/* Desenhos animados do passo a passo: corpo do cliente, mãos do terapeuta e movimentos.
   Usado pelo index.html por meio de DESENHO. Os passos de cada manobra ficam em manobras.js. */
const DESENHO=(()=>{
/* Mãos do terapeuta vistas de cima, dedos para cima (unidade: a mão tem cerca de 108). a = ponto de contato; hot = área que faz a pressão. */
const MAO={
 palma:{a:[48, 62],hot:"<ellipse class=\"ho\" cx=\"50\" cy=\"70\" rx=\"25\" ry=\"30\"/><ellipse class=\"ho\" cx=\"50\" cy=\"30\" rx=\"20\" ry=\"22\"/>",g:"<path class=\"hs\" d=\"M8.0,48.6 6.2,49.1 4.7,50.2 3.5,51.9 3.1,53.7 3.3,55.3 6.8,68.9 17.1,85.1 31.1,101.7 34.8,108.1 36.0,122.1 34.0,149.2 33.0,177.0 33.2,180.8 34.1,184.4 35.7,187.8 37.9,190.8 40.7,193.3 43.9,195.2 47.4,196.4 51.1,197.0 54.8,196.8 58.4,195.9 63.3,193.3 67.2,189.4 69.9,184.4 70.9,179.8 70.9,176.1 67.9,148.3 64.1,121.6 65.2,108.4 65.7,107.2 68.0,104.4 69.2,101.6 76.0,68.8 75.7,65.7 74.0,61.9 74.4,46.8 73.7,34.5 72.7,26.1 71.5,24.3 69.8,23.4 67.8,23.3 64.5,24.4 63.1,24.0 62.0,23.0 61.6,21.6 60.7,8.8 60.1,7.1 59.1,5.8 57.4,4.9 55.6,4.7 54.0,5.2 51.8,6.5 50.0,6.5 48.5,5.5 47.3,2.5 45.9,1.0 43.7,0.1 41.3,0.3 39.8,1.2 38.6,2.6 38.1,4.0 37.8,7.1 36.6,8.7 35.5,9.2 34.4,9.2 31.4,7.8 29.0,7.7 26.7,8.9 25.3,11.1 24.0,21.7 23.5,38.0 24.3,58.0 23.0,61.6 22.1,62.3 21.0,62.6 19.8,62.5 18.8,61.9 12.7,50.6 10.6,49.0Z\"/><path class=\"hl\" d=\"M36.8,57.0 Q36.2,34.0 36.2,17.0M49.8,57.0 Q49.6,30.0 49.4,12.0M62.6,62.0 Q63.2,44.0 62.6,30.0M26.2,38.2 Q29.4,36.5 32.8,37.8M26.5,22.0 Q29.5,20.6 32.5,22.0M39.6,32.1 Q43.0,30.5 46.4,31.9M39.7,15.0 Q42.8,13.6 45.9,15.0M53.0,35.0 Q56.3,33.5 59.6,35.0M53.0,19.1 Q56.0,17.7 59.0,18.9M66.3,46.8 Q69.3,45.7 72.1,47.2M66.4,35.0 Q69.0,33.8 71.6,35.0M10.1,68.3 Q11.9,64.7 15.9,63.7\"/><rect class=\"hn\" x=\"-3.1\" y=\"-5.2\" width=\"6.1\" height=\"8.3\" rx=\"2.6\" transform=\"translate(29.9,13.6) rotate(3)\"/><rect class=\"hn\" x=\"-3.1\" y=\"-5.3\" width=\"6.2\" height=\"8.5\" rx=\"2.6\" transform=\"translate(43.0,6.2) rotate(1)\"/><rect class=\"hn\" x=\"-3.0\" y=\"-5.1\" width=\"6.0\" height=\"8.2\" rx=\"2.5\" transform=\"translate(56.0,10.6) rotate(0)\"/><rect class=\"hn\" x=\"-2.7\" y=\"-4.5\" width=\"5.4\" height=\"7.3\" rx=\"2.3\" transform=\"translate(68.6,28.4) rotate(-3)\"/><rect class=\"hn\" x=\"-3.4\" y=\"-5.7\" width=\"6.8\" height=\"9.2\" rx=\"2.8\" transform=\"translate(9.0,55.4) rotate(-21)\"/><path class=\"hc\" d=\"M30.5,158 Q51,152 71.5,158 L75,206 Q53,212 30,206Z\"/>"},
 dedos:{a:[43, 12],hot:"<ellipse class=\"ho\" cx=\"30\" cy=\"12\" rx=\"8\" ry=\"9\"/><ellipse class=\"ho\" cx=\"43\" cy=\"5\" rx=\"8\" ry=\"9\"/><ellipse class=\"ho\" cx=\"56\" cy=\"9.5\" rx=\"8\" ry=\"9\"/>",g:"<path class=\"hs\" d=\"M23.5,38.0 23.9,52.7 23.0,53.9 19.2,55.4 17.2,57.5 14.5,68.7 14.4,70.4 17.8,84.0 18.6,86.0 31.1,101.7 34.8,108.1 36.0,122.1 34.0,149.2 33.0,178.0 33.4,181.8 34.5,185.3 36.2,188.6 38.6,191.4 41.5,193.8 44.7,195.6 48.3,196.6 52.0,197.0 55.8,196.6 58.4,195.9 61.7,194.3 66.0,190.8 69.2,186.1 70.8,180.8 70.9,176.1 67.9,148.4 64.1,121.2 65.2,108.4 65.7,107.2 68.0,104.4 69.2,101.6 75.8,69.6 75.9,66.8 74.8,63.0 76.4,54.0 74.6,44.8 73.4,42.6 71.8,41.6 70.0,41.2 68.3,41.5 66.0,42.7 64.9,42.7 63.3,41.9 62.5,40.7 60.8,9.0 60.2,7.2 58.9,5.7 57.3,4.9 55.5,4.7 54.0,5.2 51.8,6.5 50.0,6.5 48.4,5.2 47.4,2.7 46.2,1.2 44.4,0.2 42.5,0.0 40.4,0.7 38.9,2.2 38.1,3.8 37.7,7.4 36.3,8.9 34.4,9.2 31.6,7.9 29.7,7.6 27.7,8.2 26.1,9.6 25.2,11.7 24.0,21.7Z\"/><path class=\"hl\" d=\"M36.8,57.0 Q36.2,34.0 36.2,17.0M49.8,57.0 Q49.6,30.0 49.4,12.0M62.6,62.0 Q64.5,54.0 64.0,46.0M26.2,38.2 Q29.4,36.5 32.8,37.8M26.5,22.0 Q29.5,20.6 32.5,22.0M39.6,32.1 Q43.0,30.5 46.4,31.9M39.7,15.0 Q42.8,13.6 45.9,15.0M53.0,35.0 Q56.3,33.5 59.6,35.0M53.0,19.1 Q56.0,17.7 59.0,18.9M68.1,53.3 Q71.3,52.7 73.9,54.7M17.6,71.4 Q20.4,68.5 24.4,68.6\"/><rect class=\"hn\" x=\"-3.1\" y=\"-5.2\" width=\"6.1\" height=\"8.3\" rx=\"2.6\" transform=\"translate(29.9,13.6) rotate(3)\"/><rect class=\"hn\" x=\"-3.1\" y=\"-5.3\" width=\"6.2\" height=\"8.5\" rx=\"2.6\" transform=\"translate(43.0,6.2) rotate(1)\"/><rect class=\"hn\" x=\"-3.0\" y=\"-5.1\" width=\"6.0\" height=\"8.2\" rx=\"2.5\" transform=\"translate(56.0,10.6) rotate(0)\"/><rect class=\"hn\" x=\"-3.0\" y=\"-5.1\" width=\"6.0\" height=\"8.2\" rx=\"2.5\" transform=\"translate(70.1,47.0) rotate(-7)\"/><rect class=\"hn\" x=\"-3.4\" y=\"-5.7\" width=\"6.8\" height=\"9.2\" rx=\"2.8\" transform=\"translate(21.9,61.2) rotate(6)\"/><path class=\"hc\" d=\"M30.5,158 Q51,152 71.5,158 L75,206 Q53,212 30,206Z\"/>"},
 polegar:{a:[21, 36],hot:"<ellipse class=\"ho\" cx=\"21\" cy=\"36\" rx=\"10\" ry=\"13\"/>",g:"<path class=\"hs\" d=\"M20.4,29.6 18.5,30.1 16.9,31.1 15.5,32.7 14.8,34.4 14.4,52.7 18.5,77.0 27.2,101.2 30.2,106.6 31.6,108.2 34.3,110.1 35.1,111.7 36.0,122.1 34.0,149.2 33.0,178.0 33.4,181.7 34.5,185.3 36.2,188.6 38.6,191.4 41.5,193.8 44.7,195.6 48.3,196.6 52.0,197.0 55.7,196.6 61.0,194.7 64.0,192.7 66.1,190.8 69.2,186.1 70.4,182.7 70.9,179.9 70.9,176.1 67.9,148.3 64.1,121.6 65.2,108.6 66.0,107.4 69.7,104.4 71.4,101.4 71.9,99.0 73.3,85.3 74.0,83.7 74.9,82.9 94.3,73.0 100.3,69.5 101.7,68.0 102.2,66.2 101.8,64.2 100.6,62.7 98.9,61.9 96.6,62.0 84.9,66.7 83.7,66.5 82.7,65.9 81.8,64.7 81.7,63.6 82.2,61.9 83.9,60.3 100.5,46.2 101.5,44.3 101.6,42.1 100.8,40.2 99.4,39.0 97.5,38.3 95.6,38.5 87.1,43.7 76.2,51.6 74.6,52.1 72.9,51.5 72.1,50.7 71.7,49.7 71.9,47.7 80.5,33.1 86.3,25.3 86.9,23.5 86.7,21.5 85.6,19.7 83.7,18.4 81.5,18.1 79.5,18.8 71.8,26.5 64.9,35.8 63.6,36.5 61.9,36.5 60.9,35.9 60.2,35.0 59.9,33.0 62.2,25.9 65.6,17.6 65.9,15.6 65.2,13.5 63.8,12.0 61.9,11.2 59.8,11.3 58.3,11.9 57.1,13.1 51.9,21.9 46.3,36.0 40.8,55.5 36.5,59.7 35.4,60.2 34.3,60.3 32.9,59.8 32.0,58.7 29.5,50.6 27.3,35.0 26.8,33.3 25.7,31.7 24.3,30.5 22.5,29.8Z\"/><path class=\"hl\" d=\"M48.8,37.2 Q52.4,36.5 55.2,38.8M54.2,23.0 Q57.5,22.7 59.8,25.0M65.1,40.4 Q68.7,40.7 70.9,43.6M73.5,28.3 Q76.8,28.9 78.5,31.7M77.9,53.6 Q81.1,55.0 82.1,58.4M88.2,45.8 Q91.0,47.2 91.8,50.2M81.8,70.5 Q84.2,72.5 84.2,75.5M91.0,66.7 Q93.1,68.5 93.0,71.3M17.9,52.9 Q21.6,50.1 26.1,51.1\"/><rect class=\"hn\" x=\"-3.1\" y=\"-5.2\" width=\"6.1\" height=\"8.3\" rx=\"2.6\" transform=\"translate(60.5,17.0) rotate(27)\"/><rect class=\"hn\" x=\"-3.1\" y=\"-5.2\" width=\"6.1\" height=\"8.3\" rx=\"2.6\" transform=\"translate(81.3,23.8) rotate(41)\"/><rect class=\"hn\" x=\"-2.9\" y=\"-5.0\" width=\"5.9\" height=\"8.0\" rx=\"2.5\" transform=\"translate(96.2,43.6) rotate(54)\"/><rect class=\"hn\" x=\"-2.6\" y=\"-4.4\" width=\"5.2\" height=\"7.1\" rx=\"2.2\" transform=\"translate(97.3,66.4) rotate(63)\"/><rect class=\"hn\" x=\"-4.0\" y=\"-6.7\" width=\"8.0\" height=\"10.9\" rx=\"3.4\" transform=\"translate(21.1,37.9) rotate(-4)\"/><path class=\"hc\" d=\"M30.5,158 Q51,152 71.5,158 L75,206 Q53,212 30,206Z\"/>"},
 garra:{a:[48, 34],hot:"<ellipse class=\"ho\" cx=\"12\" cy=\"26\" rx=\"7\" ry=\"8\"/><ellipse class=\"ho\" cx=\"34\" cy=\"14\" rx=\"7\" ry=\"8\"/><ellipse class=\"ho\" cx=\"64\" cy=\"17\" rx=\"7\" ry=\"8\"/><ellipse class=\"ho\" cx=\"88\" cy=\"37\" rx=\"6\" ry=\"7\"/><ellipse class=\"ho\" cx=\"0\" cy=\"68\" rx=\"7\" ry=\"7\"/>",g:"<path class=\"hs\" d=\"M0.5,63.8 -1.5,64.4 -3.0,65.7 -4.0,67.7 -4.1,69.7 -3.3,71.9 2.6,80.1 15.9,90.9 30.9,101.7 34.7,107.8 36.0,122.1 34.0,149.2 33.0,178.0 33.4,181.8 34.8,186.1 36.7,189.3 39.2,192.1 42.2,194.3 45.6,195.9 49.2,196.8 52.9,197.0 56.6,196.4 60.1,195.2 64.1,192.7 67.8,188.6 69.9,184.4 71.0,178.9 67.9,148.3 64.1,121.6 65.2,108.4 65.7,107.2 68.0,104.4 69.2,101.6 75.8,69.6 76.1,66.0 83.8,55.2 89.3,45.3 92.1,39.1 92.2,37.6 91.8,36.2 90.7,34.8 89.0,33.9 87.2,33.9 85.5,34.7 69.1,55.4 67.6,56.2 65.8,56.1 64.3,54.8 63.9,53.1 66.5,39.0 68.6,25.6 68.6,17.6 67.7,15.3 66.0,13.8 63.8,13.4 61.6,14.1 60.1,15.6 53.7,36.1 52.3,43.3 51.0,44.8 49.0,45.1 47.5,44.4 46.7,43.1 44.5,34.0 38.3,13.0 37.3,11.7 36.0,10.7 34.3,10.3 32.6,10.5 30.3,12.1 29.6,13.4 29.3,14.7 29.3,22.6 31.9,40.1 31.6,41.5 30.5,42.8 28.5,43.2 27.4,42.8 26.5,42.0 18.9,30.2 15.9,24.6 14.7,23.3 12.5,22.4 10.2,22.8 8.3,24.2 7.4,26.4 8.9,35.4 14.2,47.1 23.4,62.4 25.2,71.5 24.9,73.2 23.3,74.6 21.3,74.6 11.4,70.1 3.4,64.4Z\"/><path class=\"hl\" d=\"M16.9,45.9 Q19.1,42.6 23.1,42.1M11.3,34.5 Q13.3,31.8 16.7,31.5M34.4,36.9 Q37.6,34.3 41.6,35.1M31.9,22.7 Q34.7,20.6 38.1,21.3M56.4,37.4 Q60.3,36.4 63.6,38.6M60.0,24.3 Q63.3,23.6 66.0,25.7M76.4,50.1 Q79.9,50.8 81.6,53.9M82.8,41.5 Q85.7,42.0 87.2,44.5M6.0,79.2 Q6.6,75.1 10.0,72.8\"/><rect class=\"hn\" x=\"-2.9\" y=\"-4.8\" width=\"5.8\" height=\"7.8\" rx=\"2.4\" transform=\"translate(12.2,27.7) rotate(-18)\"/><rect class=\"hn\" x=\"-2.9\" y=\"-5.0\" width=\"5.9\" height=\"8.0\" rx=\"2.5\" transform=\"translate(34.1,15.8) rotate(-8)\"/><rect class=\"hn\" x=\"-2.9\" y=\"-4.8\" width=\"5.8\" height=\"7.8\" rx=\"2.4\" transform=\"translate(63.9,18.8) rotate(8)\"/><rect class=\"hn\" x=\"-2.6\" y=\"-4.4\" width=\"5.2\" height=\"7.1\" rx=\"2.2\" transform=\"translate(87.6,38.6) rotate(31)\"/><rect class=\"hn\" x=\"-3.2\" y=\"-5.5\" width=\"6.5\" height=\"8.8\" rx=\"2.7\" transform=\"translate(1.8,69.8) rotate(-45)\"/><path class=\"hc\" d=\"M30.5,158 Q51,152 71.5,158 L75,206 Q53,212 30,206Z\"/>"},
 pinca:{a:[35, 34],hot:"<ellipse class=\"ho\" cx=\"17\" cy=\"40\" rx=\"9\" ry=\"10\"/><ellipse class=\"ho\" cx=\"48\" cy=\"25\" rx=\"10\" ry=\"9\"/><ellipse class=\"ho\" cx=\"68\" cy=\"24\" rx=\"10\" ry=\"9\"/>",g:"<g class=\"th\"><path class=\"hs\" d=\"M16.7,34.2 13.8,35.2 11.9,37.3 5.3,53.2 4.8,55.3 5.1,58.1 11.9,79.4 13.8,82.2 33.4,100.8 35.8,102.2 38.4,102.9 41.6,102.9 44.2,102.2 47.8,99.8 50.2,96.2 51.0,92.0 50.2,87.8 48.8,85.4 46.6,83.2 26.9,70.0 19.6,55.1 22.7,41.1 22.6,38.3 21.7,36.5 20.2,35.2 18.4,34.4Z\"/><rect class=\"hn\" x=\"-3.6\" y=\"-6.1\" width=\"7.2\" height=\"9.9\" rx=\"3.0\" transform=\"translate(16.4,41.9) rotate(17)\"/></g><path class=\"hs\" d=\"M27.8,53.8 25.4,56.6 24.2,58.7 23.6,60.8 23.6,63.2 31.3,101.6 32.3,104.2 34.8,107.9 35.9,121.9 34.0,149.2 33.0,178.0 33.4,181.7 34.5,185.3 36.2,188.6 38.6,191.5 41.5,193.8 44.8,195.6 48.3,196.6 52.0,197.0 55.7,196.6 60.9,194.8 65.4,191.5 68.7,187.0 70.4,182.6 71.0,179.0 70.9,176.1 67.8,147.5 64.1,121.6 65.2,108.1 65.6,107.2 68.0,104.4 69.2,101.5 75.8,69.5 75.9,64.5 78.3,60.1 84.0,53.7 89.4,49.5 90.1,47.8 90.1,46.2 89.4,44.5 88.1,43.4 86.4,42.8 84.8,43.0 78.4,46.1 70.2,53.2 68.9,53.5 67.8,53.1 67.0,52.1 66.9,51.0 68.4,46.8 74.9,37.8 80.9,32.6 81.7,30.4 81.3,28.0 79.6,26.1 77.3,25.3 75.2,25.6 71.1,27.8 70.0,27.8 69.1,27.3 68.4,26.5 68.3,25.4 69.8,22.4 69.9,20.0 68.8,17.8 66.7,16.3 65.0,16.0 63.3,16.3 57.5,19.4 56.2,19.1 53.7,17.3 51.3,17.1 49.2,17.9 41.5,23.4 40.2,24.8 31.1,39.5Z\"/><path class=\"hl\" d=\"M33.5,41.3 Q37.3,40.4 40.5,42.7M42.2,26.4 Q45.7,26.7 47.8,29.6M46.6,37.2 Q50.4,36.5 53.4,38.8M55.4,24.3 Q58.8,24.8 60.6,27.7M59.9,42.8 Q63.5,42.6 66.1,45.2M68.7,32.1 Q71.8,32.9 73.3,35.9M71.5,55.5 Q74.7,55.9 76.5,58.5M79.2,48.2 Q81.8,49.2 82.8,51.8\"/><rect class=\"hn\" x=\"-3.1\" y=\"-5.3\" width=\"6.2\" height=\"8.5\" rx=\"2.6\" transform=\"translate(51.2,22.7) rotate(49)\"/><rect class=\"hn\" x=\"-3.1\" y=\"-5.3\" width=\"6.2\" height=\"8.5\" rx=\"2.6\" transform=\"translate(64.2,21.6) rotate(54)\"/><rect class=\"hn\" x=\"-2.9\" y=\"-5.0\" width=\"5.9\" height=\"8.0\" rx=\"2.5\" transform=\"translate(76.3,30.5) rotate(56)\"/><rect class=\"hn\" x=\"-2.6\" y=\"-4.4\" width=\"5.2\" height=\"7.1\" rx=\"2.2\" transform=\"translate(85.4,47.4) rotate(59)\"/><path class=\"hc\" d=\"M30.5,158 Q51,152 71.5,158 L75,206 Q53,212 30,206Z\"/>"},
 punho:{a:[49, 56],hot:"<ellipse class=\"ho\" cx=\"49\" cy=\"54\" rx=\"26\" ry=\"14\"/>",g:"<path class=\"hs\" d=\"M23.9,58.0 21.8,60.2 21.0,61.9 16.6,76.1 16.4,78.7 17.3,81.6 28.0,100.6 30.4,103.3 33.8,105.4 34.7,106.8 36.0,122.1 34.0,149.2 33.0,178.0 33.6,182.6 34.8,186.1 36.7,189.3 39.2,192.1 42.2,194.3 45.6,195.9 49.2,196.8 52.9,197.0 56.6,196.4 61.7,194.3 66.1,190.8 69.2,186.2 70.8,180.8 70.9,176.2 67.9,148.3 64.1,121.3 65.5,105.4 66.1,104.4 68.6,102.8 70.5,101.0 72.0,98.7 72.8,96.1 75.0,64.5 74.7,61.8 73.7,59.3 73.0,56.1 71.4,53.7 68.9,52.0 64.4,51.1 62.0,48.1 60.0,46.6 58.4,45.9 55.9,45.6 50.9,46.7 47.7,45.0 45.3,44.4 42.9,44.6 41.2,45.1 36.9,48.0 32.1,47.6 30.5,48.0 28.4,49.0 27.0,50.1 25.6,52.1 24.8,54.3 24.5,56.6Z\"/><path class=\"hl\" d=\"M38.8,49 Q38,58 39.5,68 M50.2,47 Q50,58 50.3,70 M61.4,50 Q62,60 61,70 M27,56 Q33,51 39,52 M39,52 Q45,46 51,49 M51,49 Q57,47 62,51 M20,82 Q26,74 33,70\"/><path class=\"hc\" d=\"M30.5,158 Q51,152 71.5,158 L75,206 Q53,212 30,206Z\"/>"},
 concha:{a:[48, 56],hot:"<path class=\"hr\" d=\"M26,62 Q22,100 50,104 Q76,100 72,64 Q66,18 46,10 Q30,18 26,62Z\"/>",g:"<path class=\"hs\" d=\"M26.7,43.5 25.8,45.4 23.4,47.0 22.1,48.7 16.6,61.7 16.2,64.3 18.7,81.2 19.3,83.2 29.8,100.1 31.3,101.9 32.5,104.6 34.4,107.0 34.8,108.1 36.0,122.1 34.0,149.2 33.0,178.0 33.4,181.7 34.4,185.3 36.2,188.5 38.6,191.4 41.4,193.8 44.7,195.5 48.3,196.6 52.0,197.0 55.7,196.6 61.0,194.8 65.5,191.4 67.3,189.3 69.2,186.2 70.8,180.8 70.9,176.1 67.9,148.4 64.1,121.2 65.2,108.4 65.7,107.2 68.0,104.4 69.2,101.6 75.8,69.6 75.8,66.4 74.8,63.8 72.2,61.0 71.7,59.9 70.3,48.9 68.3,38.8 65.9,31.0 64.4,29.3 61.3,28.3 60.2,27.2 58.7,18.8 57.6,16.8 55.4,15.4 51.7,14.9 49.5,12.4 48.1,11.5 45.8,11.0 43.6,11.6 42.0,13.0 40.8,15.6 40.1,16.4 39.0,16.9 35.9,17.5 33.8,19.2 30.0,28.4 26.9,40.7Z\"/><path class=\"hl\" d=\"M37.6,56.0 Q38.4,38.0 40.5,25.0M49.4,56.0 Q49.6,36.0 50.0,22.0M60.8,62.0 Q60.0,46.0 58.6,33.0M29.6,41.8 Q33.1,40.5 36.4,42.2M32.4,29.4 Q35.8,28.6 38.6,30.6M40.5,35.9 Q44.0,34.4 47.5,36.1M41.9,23.7 Q45.1,22.6 48.1,24.3M51.7,40.1 Q55.0,38.5 58.3,39.9M51.5,28.1 Q54.4,26.6 57.5,27.9M62.0,50.3 Q64.9,48.7 68.0,49.7M60.8,40.4 Q63.3,38.8 66.2,39.6M19.4,64.9 Q22.6,62.4 26.6,63.1\"/><rect class=\"hn\" x=\"-3.1\" y=\"-5.3\" width=\"6.2\" height=\"8.5\" rx=\"2.6\" transform=\"translate(37.7,23.0) rotate(17)\"/><rect class=\"hn\" x=\"-3.1\" y=\"-5.3\" width=\"6.2\" height=\"8.5\" rx=\"2.6\" transform=\"translate(45.9,17.0) rotate(7)\"/><rect class=\"hn\" x=\"-3.0\" y=\"-5.1\" width=\"6.0\" height=\"8.2\" rx=\"2.5\" transform=\"translate(54.1,21.0) rotate(-4)\"/><rect class=\"hn\" x=\"-2.8\" y=\"-4.6\" width=\"5.5\" height=\"7.5\" rx=\"2.3\" transform=\"translate(62.2,33.8) rotate(-12)\"/><rect class=\"hn\" x=\"-3.4\" y=\"-5.7\" width=\"6.8\" height=\"9.2\" rx=\"2.8\" transform=\"translate(26.5,52.6) rotate(17)\"/><path class=\"hl\" d=\"M32,78 Q50,64 68,78\"/><path class=\"hc\" d=\"M30.5,158 Q51,152 71.5,158 L75,206 Q53,212 30,206Z\"/>"},
 borda:{a:[50, 48],hot:"<ellipse class=\"ho\" cx=\"52\" cy=\"45\" rx=\"15\" ry=\"42\"/>",g:"<path class=\"hs\" d=\"M38.1,93.4 35.4,98.8 34.5,103.2 36.0,122.1 34.0,149.2 33.0,177.1 33.2,180.8 34.1,184.4 35.7,187.8 37.9,190.8 40.7,193.3 43.9,195.2 47.4,196.4 51.1,197.0 54.8,196.8 58.4,195.9 61.7,194.3 64.1,192.7 66.7,190.0 68.7,187.0 69.9,184.4 70.8,180.8 71.0,177.1 67.8,147.5 64.1,121.6 65.4,102.5 64.3,98.1 61.9,93.6 61.4,68.9 57.3,36.8 53.4,10.4 52.7,8.9 51.6,7.7 50.2,6.8 48.6,6.4 46.4,6.6 44.5,7.7 43.1,9.3 42.4,11.4 38.5,69.4Z\"/><path class=\"hs\" d=\"M43.8,40.0 42.1,40.4 40.8,41.1 39.8,42.2 39.1,43.8 37.0,53.4 36.0,72.7 41.3,94.2 42.1,96.2 43.6,98.4 45.8,99.9 48.2,100.8 50.9,101.0 54.2,99.9 57.0,97.7 58.6,94.6 59.0,91.1 58.3,88.6 49.9,70.3 48.8,43.5 48.0,42.0 46.8,40.8 45.2,40.1Z\"/><rect class=\"hn\" x=\"-3.1\" y=\"-5.3\" width=\"6.2\" height=\"8.5\" rx=\"2.6\" transform=\"translate(43.9,46.1) rotate(6)\"/><path class=\"hl\" d=\"M52,62 Q52,38 50,14 M56,66 Q56,44 53,22\"/><path class=\"hc\" d=\"M30.5,158 Q51,152 71.5,158 L75,206 Q53,212 30,206Z\"/>"},
 antebraco:{a:[38, -2],hot:"<ellipse class=\"ho\" cx=\"34\" cy=\"-2\" rx=\"42\" ry=\"20\"/>",g:"<path class=\"hs\" d=\"M-1.6,-16.9 -5.7,-16.0 -9.4,-14.2 -12.6,-11.4 -14.6,-8.7 -32.5,26.3 -43.1,56.2 -43.9,60.1 -43.9,64.0 -43.1,67.8 -41.6,71.5 -39.4,74.7 -36.7,77.5 -33.4,79.7 -29.8,81.1 -26.9,81.8 -23.1,82.0 -17.3,80.8 -14.6,79.7 -12.1,78.0 -9.2,75.5 -7.4,73.1 -5.2,68.8 4.8,40.8 12.0,18.4 12.6,17.3 13.8,16.5 31.7,15.4 71.2,10.9 95.9,8.8 102.0,10.2 115.0,24.0 124.2,28.8 126.4,29.2 128.1,28.6 129.4,27.5 130.1,25.9 130.4,22.6 131.3,21.4 132.4,20.9 134.4,21.1 139.9,24.8 141.8,24.9 143.6,24.1 144.9,22.0 144.7,18.6 145.5,16.7 147.4,15.8 149.8,16.2 151.3,16.0 152.6,15.3 153.6,14.2 154.2,12.0 153.4,9.2 153.5,8.0 153.9,7.0 155.6,5.2 156.2,3.6 155.9,1.4 154.5,-0.4 142.4,-7.4 140.7,-8.0 121.7,-9.4 116.6,-10.5 96.3,-10.9 71.9,-14.9 30.9,-19.5Z\"/><path class=\"hl\" d=\"M128,-1 L146,3 M126,7 L143,12 M-4,-13 Q6,-6 14,-12 M8,16 Q2,10 -4,12\"/><path class=\"hc\" d=\"M-33,24 Q-14,20 6,38 L-2,78 Q-26,92 -52,76Z\"/>"},
 cotovelo:{a:[0, 0],hot:"<ellipse class=\"ho\" cx=\"0\" cy=\"3\" rx=\"15\" ry=\"13\"/>",g:"<path class=\"hs\" d=\"M-32.4,54.3 -39.3,72.3 -40.0,75.5 -40.6,85.6 -40.3,88.1 -39.6,90.1 -38.3,91.8 -36.7,93.2 -34.9,94.1 -32.0,94.6 -29.1,94.1 -26.5,92.6 -24.6,90.4 -18.7,79.7 -13.9,60.9 -5.8,44.0 -4.8,42.9 -3.7,42.6 -1.7,43.0 -0.4,44.6 8.1,80.4 10.7,85.3 14.0,88.7 17.9,91.2 22.3,92.6 27.0,93.0 31.5,92.2 35.7,90.3 39.4,87.5 41.8,84.5 43.9,80.4 44.8,76.8 45.0,74.0 44.8,71.2 43.9,67.6 25.1,27.8 9.2,-0.1 6.9,-2.5 3.7,-4.4 -0.0,-5.0 -3.7,-4.3 -7.0,-2.5 -9.4,0.4 -25.5,27.2Z\"/><path class=\"hl\" d=\"M-6,2 Q0,-1 6,2 M-3,34 Q-1,28 2,33 M-24,86 Q-20,78 -20,70\"/><path class=\"hc\" d=\"M3,56 Q22,42 44,50 L56,92 Q34,104 14,98Z\"/>"},
};
const CLI_PALMA="<path class=\"cs\" d=\"M23.0,59.9 22.7,62.1 21.4,63.4 19.6,63.7 17.9,63.0 12.6,57.6 4.6,44.9 2.6,43.0 0.5,42.4 -1.7,42.7 -3.6,43.7 -5.0,45.4 -5.6,47.4 -5.4,49.6 1.0,65.6 13.0,83.7 29.5,101.7 32.2,104.1 34.2,107.5 35.4,123.7 32.6,148.3 29.0,198.9 29.2,203.0 30.2,207.0 31.5,209.9 33.7,213.3 36.6,216.2 39.2,218.0 42.9,219.8 46.9,220.8 50.0,221.0 54.1,220.6 57.1,219.8 59.9,218.5 62.5,216.8 64.9,214.8 66.9,212.5 68.5,209.9 70.1,206.1 70.8,203.1 71.0,198.9 67.4,148.3 64.6,123.7 65.7,108.2 66.2,106.7 68.3,103.9 69.2,101.5 75.9,69.2 76.0,67.3 75.4,64.7 75.4,63.5 80.2,49.6 87.1,27.3 87.3,25.5 86.8,23.9 85.4,22.4 83.6,21.7 81.6,21.9 79.9,23.0 79.1,24.1 75.5,32.1 71.4,42.2 70.0,43.4 67.9,43.6 66.3,42.6 65.5,40.7 68.1,18.6 68.9,8.2 68.4,5.9 66.9,4.1 65.2,3.2 63.0,3.2 61.1,4.0 59.7,5.7 57.0,16.9 54.6,30.1 53.6,31.6 51.6,32.4 49.6,31.8 48.8,30.9 48.3,29.7 46.5,1.5 45.9,-0.4 44.6,-1.9 42.4,-2.9 40.1,-2.8 38.0,-1.6 36.8,0.4 35.7,12.8 35.6,27.3 34.9,29.0 33.4,30.0 31.2,29.9 30.2,29.2 29.5,28.2 25.4,8.8 24.8,7.4 23.5,6.0 21.8,5.2 20.0,5.0 18.1,5.6 16.3,7.3 15.5,9.5 16.2,21.5 18.8,39.2Z\"/><path class=\"cl\" d=\"M21.6,38.8 Q24.7,36.5 28.4,37.2M18.9,21.6 Q21.7,19.6 25.1,20.4M38.5,31.1 Q41.9,29.4 45.5,30.9M38.3,13.1 Q41.5,11.6 44.7,12.9M56.6,34.5 Q60.2,33.5 63.4,35.5M59.5,17.6 Q62.7,16.6 65.5,18.4M72.2,47.0 Q75.5,46.7 77.8,49.0M77.5,33.1 Q80.4,32.8 82.5,34.9M26,70 Q46,66 70,78 M27,80 Q46,76 66,90 M30,66 Q50,74 44,104 M38,113 Q50,117 62,113\"/>";
const CLI_DORSO="<path class=\"cs\" d=\"M23.0,59.9 22.7,62.1 21.4,63.4 19.6,63.7 17.9,63.0 12.6,57.6 4.6,44.9 2.6,43.0 0.5,42.4 -1.7,42.7 -3.6,43.7 -5.0,45.4 -5.6,47.4 -5.4,49.6 1.0,65.6 13.0,83.7 29.5,101.7 32.2,104.1 34.2,107.5 35.4,123.7 32.6,148.3 29.0,198.9 29.2,203.0 30.2,207.0 31.5,209.9 33.7,213.3 36.6,216.2 39.2,218.0 42.9,219.8 46.9,220.8 50.0,221.0 54.1,220.6 57.1,219.8 59.9,218.5 62.5,216.8 64.9,214.8 66.9,212.5 68.5,209.9 70.1,206.1 70.8,203.1 71.0,198.9 67.4,148.3 64.6,123.7 65.7,108.2 66.2,106.7 68.3,103.9 69.2,101.5 75.9,69.2 76.0,67.3 75.4,64.7 75.4,63.5 80.2,49.6 87.1,27.3 87.3,25.5 86.8,23.9 85.4,22.4 83.6,21.7 81.6,21.9 79.9,23.0 79.1,24.1 75.5,32.1 71.4,42.2 70.0,43.4 67.9,43.6 66.3,42.6 65.5,40.7 68.1,18.6 68.9,8.2 68.4,5.9 66.9,4.1 65.2,3.2 63.0,3.2 61.1,4.0 59.7,5.7 57.0,16.9 54.6,30.1 53.6,31.6 51.6,32.4 49.6,31.8 48.8,30.9 48.3,29.7 46.5,1.5 45.9,-0.4 44.6,-1.9 42.4,-2.9 40.1,-2.8 38.0,-1.6 36.8,0.4 35.7,12.8 35.6,27.3 34.9,29.0 33.4,30.0 31.2,29.9 30.2,29.2 29.5,28.2 25.4,8.8 24.8,7.4 23.5,6.0 21.8,5.2 20.0,5.0 18.1,5.6 16.3,7.3 15.5,9.5 16.2,21.5 18.8,39.2Z\"/><path class=\"cl\" d=\"M21.6,38.8 Q24.7,36.5 28.4,37.2M18.9,21.6 Q21.7,19.6 25.1,20.4M38.5,31.1 Q41.9,29.4 45.5,30.9M38.3,13.1 Q41.5,11.6 44.7,12.9M56.6,34.5 Q60.2,33.5 63.4,35.5M59.5,17.6 Q62.7,16.6 65.5,18.4M72.2,47.0 Q75.5,46.7 77.8,49.0M77.5,33.1 Q80.4,32.8 82.5,34.9M32,64 Q38,84 45,100 M43,62 Q45,82 48,100 M56,64 Q54,84 52,100 M66,70 Q60,88 56,100\"/><rect class=\"cn\" x=\"-3.1\" y=\"-5.3\" width=\"6.2\" height=\"8.5\" rx=\"2.6\" transform=\"translate(20.7,11.3) rotate(-8)\"/><rect class=\"cn\" x=\"-3.1\" y=\"-5.3\" width=\"6.2\" height=\"8.5\" rx=\"2.6\" transform=\"translate(41.5,3.3) rotate(0)\"/><rect class=\"cn\" x=\"-3.1\" y=\"-5.2\" width=\"6.1\" height=\"8.3\" rx=\"2.6\" transform=\"translate(63.8,9.2) rotate(9)\"/><rect class=\"cn\" x=\"-2.7\" y=\"-4.5\" width=\"5.4\" height=\"7.3\" rx=\"2.3\" transform=\"translate(82.6,27.0) rotate(21)\"/><rect class=\"cn\" x=\"-3.5\" y=\"-5.9\" width=\"7.0\" height=\"9.5\" rx=\"2.9\" transform=\"translate(0.8,49.7) rotate(-27)\"/>";

/* ---------- Pranchas: o corpo do cliente ----------
   Bases claras feitas a partir das ilustrações da Click Massagem (assets/passos/*.webp).
   w,h: medidas da prancha; hs: escala da mão (mão em tamanho real em relação ao corpo); ax: eixo de simetria. */
const im=(f,w,h)=>`<image href="assets/passos/${f}.webp" width="${w}" height="${h}"/>`;
const PR={
 costas:{hs:2.45,ax:650,art:()=>im('costas',1300,1349)},
 tronco:{hs:2.75,ax:636,art:()=>im('tronco',1272,1312)},
 corpoB:{hs:1.25,ax:529,art:()=>im('corpo-costas',1058,1491)},
 corpoF:{hs:1.25,ax:528,art:()=>im('corpo-frente',1055,1491)},
 pernaB:{hs:2.35,art:()=>im('perna-costas',1024,1536)},
 pernaF:{hs:2.35,art:()=>im('perna-frente',1024,1536)},
 braco:{hs:2.9,art:()=>im('braco',1055,1491)},
 antebraco:{hs:3,art:()=>im('antebraco',1024,1536)},
 antebracoD:{hs:3,art:()=>im('antebraco-dorso',1055,1491)},
 perfil:{hs:3.5,art:()=>im('cabeca',1229,1280)},
 /* o mesmo perfil deitado de barriga para cima, com a cabeça à esquerda, como na maca */
 deitado:{hs:3.5,art:()=>`<rect class="tbt" x="-300" y="1160" width="2000" height="50" rx="14"/><rect class="tbp" x="40" y="1056" width="420" height="106" rx="46"/><g transform="translate(0,1229) rotate(-90)">${im('cabeca',1229,1280)}</g>`},
 palma:{hs:.8,ax:50,art:()=>CLI_PALMA},
 dorso:{hs:.8,ax:50,art:()=>CLI_DORSO},
 rosto:{hs:1.35,ax:200,art:()=>`<path class="cs" d="M150,380 C152,430 140,452 96,468 L96,560 L304,560 L304,468 C260,452 248,430 250,380Z"/>
  <path class="cs" d="M88,222 C70,212 66,236 72,262 C76,284 88,292 94,282Z M312,222 C330,212 334,236 328,262 C324,284 312,292 306,282Z"/>
  <path d="M200,42 C126,42 86,96 86,180 C86,256 100,318 132,366 C156,402 180,416 200,416 C220,416 244,402 268,366 C300,318 314,256 314,180 C314,96 274,42 200,42Z" fill="url(#pele)" stroke="#9a7763" stroke-width="1.6"/>
  <path d="M86,190 C76,88 122,34 200,34 C278,34 324,88 314,190 C306,150 292,122 268,108 C226,94 174,94 132,108 C108,122 94,150 86,190Z" fill="#a98b7b" stroke="#80675a" stroke-width="1.4"/>
  <g fill="none" stroke="#8a6a58" stroke-linecap="round"><path stroke-width="5" stroke-opacity=".55" d="M122,200 Q146,186 176,197 M278,200 Q254,186 224,197"/><path stroke-width="2.2" d="M126,230 Q148,243 172,231 M274,230 Q252,243 228,231"/><path stroke-width="1.6" d="M190,214 Q188,262 180,284 Q182,298 192,294 Q200,302 208,294 Q218,298 220,284 Q212,262 210,214" stroke-opacity=".6"/></g>
  <path d="M160,338 Q184,324 200,331 Q216,324 240,338 Q218,360 200,360 Q182,360 160,338Z" fill="#dba08a" stroke="#a87560" stroke-width="1.2"/><path d="M162,338 Q200,344 238,338" fill="none" stroke="#a87560" stroke-width="1.2"/>
  <g fill="#c98a6e" fill-opacity=".16"><ellipse cx="126" cy="292" rx="22" ry="34" transform="rotate(12 126 292)"/><ellipse cx="274" cy="292" rx="22" ry="34" transform="rotate(-12 274 292)"/></g>`},
 sola:{hs:1.9,art:()=>`<path d="M196,470 C158,470 136,440 138,402 C140,352 128,312 116,262 C104,206 104,156 142,132 C180,112 244,116 272,150 C296,182 288,226 278,270 C264,326 258,364 256,410 C254,446 234,470 196,470Z" fill="url(#pele)" stroke="#9a7763" stroke-width="1.6"/>
  ${[[134,96,27,36,-8],[178,84,16,26,-2],[211,88,14.5,24,4],[241,100,13.5,21,10],[267,120,13,18,18]].map(([x,y,a,b,r])=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" transform="rotate(${r} ${x} ${y})" fill="url(#pele)" stroke="#9a7763" stroke-width="1.6"/>`).join('')}
  <g fill="#c98a6e" fill-opacity=".2"><ellipse cx="197" cy="426" rx="42" ry="32"/><ellipse cx="146" cy="176" rx="30" ry="26"/><ellipse cx="232" cy="186" rx="34" ry="24"/></g><path class="cl" d="M150,216 Q166,300 164,372 M174,214 Q196,206 262,232"/>`}
};
/* Recorte padrão de cada prancha */
const RC={dorsal:['costas','170 360 960 960'],lombar:['costas','325 700 650 650'],trapezio:['costas','230 150 840 840'],nuca:['costas','390 0 520 520'],ombro:['costas','130 380 560 560'],
 peito:['tronco','36 -70 1200 1080'],abdome:['tronco','176 400 920 920'],gluteos:['corpoB','349 520 360 360'],coxaB:['pernaB','150 160 780 780'],pant:['pernaB','140 780 756 756'],pernaB:['pernaB','-60 -10 1240 1556'],
 coxaF:['pernaF','120 100 780 780'],canela:['pernaF','130 790 740 740'],pernaF:['pernaF','-90 -10 1240 1556'],joelho:['pernaF','330 580 420 420'],peito_pe:['pernaF','340 1180 400 400'],
 braco:['braco','-10 480 1000 1000'],bracoF:['corpoF','120 210 560 680'],ombroF:['corpoF','230 190 340 340'],ante:['antebraco','30 250 1000 1000'],anteD:['antebracoD','20 20 1000 1000'],maoD:['antebracoD','330 780 700 700'],
 palma:['palma','-32 -20 164 164'],dorso:['dorso','-32 -20 164 164'],rosto:['rosto','0 10 400 440'],perfil:['perfil','0 0 1229 1229'],deitado:['deitado','-160 120 1400 1160'],sola:['sola','-20 30 440 460'],
 corpoB:['corpoB','-120 -10 1300 1510'],corpoF:['corpoF','-120 -10 1300 1510'],pernasF:['corpoF','130 640 860 860'],colo:['corpoF','200 60 656 656']};

/* ---------- Geometria ---------- */
const rad=a=>a*Math.PI/180,f1=v=>(+v).toFixed(1);
/* toalha morna, desenhada sobre o corpo e sob as mãos */
const pano=(x,y,w,h)=>`<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h*.09}" fill="#fffdf8" stroke="#c9b8a8" stroke-width="${h*.018}"/><path d="M${x+w*.05},${y+h*.2} H${x+w*.95} M${x+w*.05},${y+h*.8} H${x+w*.95}" stroke="#d7c1a9" stroke-width="${h*.035}"/></g>`;
const PANO={lombar:pano(400,900,500,220),pe:pano(88,240,230,170)};
const PT=s=>s.trim().split(/\s+/).map(p=>p.split(',').map(Number));
/* curva suave (Catmull-Rom) que passa pelos pontos, em n amostras de mesmo comprimento */
function curva(P,n=90){
 if(P.length<2)return [P[0]];
 const D=[];for(let i=0;i<P.length-1;i++){const p0=P[i-1]||P[i],p1=P[i],p2=P[i+1],p3=P[i+2]||p2;
  for(let k=0;k<24;k++){const t=k/24,q=j=>.5*(2*p1[j]+(p2[j]-p0[j])*t+(2*p0[j]-5*p1[j]+4*p2[j]-p3[j])*t*t+(3*p1[j]-p0[j]-3*p2[j]+p3[j])*t*t*t);D.push([q(0),q(1)])}}
 D.push(P[P.length-1]);const L=[0];for(let i=1;i<D.length;i++)L.push(L[i-1]+Math.hypot(D[i][0]-D[i-1][0],D[i][1]-D[i-1][1]));
 const T=L[L.length-1],O=[];let i=0;for(let k=0;k<n;k++){const s=T*k/(n-1);while(i<L.length-2&&L[i+1]<s)i++;const u=(s-L[i])/((L[i+1]-L[i])||1);O.push([D[i][0]+(D[i+1][0]-D[i][0])*u,D[i][1]+(D[i+1][1]-D[i][1])*u])}
 O.len=T;return O}
const at=(C,t)=>{if(C.length<2)return [...C[0],0];t=Math.max(0,Math.min(1,t));const x=t*(C.length-1),i=Math.min(C.length-2,Math.floor(x)),u=x-i,a=C[i],b=C[i+1];return [a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,Math.atan2(b[1]-a[1],b[0]-a[0])]};
const dd=C=>'M'+C.map(p=>f1(p[0])+','+f1(p[1])).join(' ');
const ease=t=>t<.5?2*t*t:1-2*(1-t)*(1-t),lerp=(a,b,t)=>a+(b-a)*t;
const circ=(x,y,r,ry=r,a0=-90,v=.93)=>{const o=[];for(let k=0;k<=60;k++){const a=rad(a0)+k/60*2*Math.PI*v;o.push([x+r*Math.cos(a),y+ry*Math.sin(a)])}return o};
/* contorno de um membro: dois círculos ligados */
function cap(x1,y1,r1,x2,y2,r2){const d=Math.hypot(x2-x1,y2-y1)||1,b=Math.atan2(y2-y1,x2-x1),k=Math.acos(Math.max(-1,Math.min(1,(r1-r2)/d))),p=(x,y,r,a)=>f1(x+r*Math.cos(a))+','+f1(y+r*Math.sin(a));
 return `M${p(x1,y1,r1,b+k)} A${r1},${r1} 0 ${k<Math.PI/2?1:1} 1 ${p(x1,y1,r1,b-k)} L${p(x2,y2,r2,b-k)} A${r2},${r2} 0 0 1 ${p(x2,y2,r2,b+k)}Z`}
const rot=([x,y],[cx,cy],a)=>{const c=Math.cos(rad(a)),s=Math.sin(rad(a));return [cx+(x-cx)*c-(y-cy)*s,cy+(x-cx)*s+(y-cy)*c]};

/* ---------- Movimentos ----------
   k: g desliza com pressão · r volta sem pressão · c círculos · z fricção atravessada · h pressão parada · m amassar · q torcer · t percussão
      w sacudir · v vibrar · x afastar ou puxar e segurar · s movimento da articulação (cena própria em CENA)
   p: pontos do caminho · a: para onde os dedos apontam (0 = cabeça, 90 = direita, 180 = pés) · m: a outra mão espelha · alt: mãos alternadas
   f: 'e' mão esquerda, 'd' mão direita · t: título do passo · n: explicação */
const DUR={g:3.8,r:3.2,c:6,z:4.4,h:2,m:6,q:4,t:4.6,w:3,v:4,x:4.2,s:5};
const LARG={palma:46,polegar:20,dedos:36,garra:70,pinca:60,punho:40,concha:48,borda:26,antebraco:62,cotovelo:26};
function maosDe(s,P){
 /* devolve [{flip,mir,fn}] : fn(fase) -> posição da mão */
 const hs=(s.hs||P.hs),C=s._c,a=s.a||0,W=LARG[s.h]*hs,len=C.len||0,out=[];
 const flip=s.f?s.f==='e':(s.m?Math.cos(rad(a))>-.01:false);
 const add=(fn,fl=flip)=>{out.push({fl,fn});if(s.m)out.push({fl:!fl,mir:1,fn})};
 const k=s.k;
 if(k==='g'||k==='r'){
  const mv=t=>{const u=t<.08?0:t<.78?ease((t-.08)/.7):1,[x,y]=at(C,u);return {x,y,a:s.a2!=null?lerp(a,s.a2,u):a,o:t<.08?t/.08:t>.9?Math.max(0,1-(t-.9)/.1):1,z:1+(t<.08?(.08-t):t>.86?(t-.86):0)*.9}};
  add(mv);if(s.alt)add(t=>mv((t+.5)%1),!flip);
 }else if(k==='c'){
  const r=(s.r||9)*hs,n=Math.max(3,Math.round(len/(r*1.5)));
  add(t=>{const u=t<.92?t/.92:1,[x,y]=at(C,u),q=2*Math.PI*n*u-Math.PI/2;return {x:x+r*Math.cos(q),y:y+r*Math.sin(q),a,o:t>.95?1-(t-.95)/.05:t<.04?t/.04:1}});
 }else if(k==='z'){
  const A=(s.r||9)*hs;add(t=>{const n=s._n,u=Math.min(n-1,Math.floor(t*n)),[x,y,d]=at(C,n>1?u/(n-1):.5),fa=s.d!=null?rad(s.d):d+Math.PI/2,o=A*Math.sin(t*n*2*Math.PI*3);return {x:x+Math.cos(fa)*o,y:y+Math.sin(fa)*o,a}});
 }else if(k==='h'){
  const n=s._p.length;add(t=>{const q=t*n,i=Math.min(n-1,Math.floor(q)),u=q-i,A=s._p[i],B=s._p[(i+1)%n],e=n>1&&u>.8?ease((u-.8)/.2):0,pr=u<.15?u/.15:u<.7?1:u<.85?1-(u-.7)/.15:0;return {x:lerp(A[0],B[0],e),y:lerp(A[1],B[1],e),a,z:1.05-.07*pr,hot:pr,o:i===n-1&&n>2&&u>.8?1-e:n>2&&i===0&&u<.1?u/.1:1}});
  if(s.p2){const B=PT(s.p2);out.push({fl:!flip,fn:t=>{const u=t*n%1,pr=u<.15?u/.15:u<.7?1:u<.85?1-(u-.7)/.15:0;return {x:B[0][0],y:B[0][1],a:s.a3!=null?s.a3:a,z:1.05-.07*pr,hot:pr}}})}
 }else if(k==='m'){
  /* duas pegadas lado a lado, uma aperta enquanto a outra solta */
  const G=(s.gap||80)*hs,one=s.um,sob=Math.max(0,len-G),d0=C.length>1?[(C[C.length-1][0]-C[0][0])/len,(C[C.length-1][1]-C[0][1])/len]:[0,0];
  const mk=(sg,ph)=>t=>{const u=t<.5?ease(t*2):ease(2-t*2),g=.5+.5*Math.sin(t*2*Math.PI*4+ph),L=6*hs*g;let x,y;
   if(one||!len)[x,y]=at(C,u);else{const c=(Math.min(G,len)/2+sob*u)/len,q=sg*G/2,v=c+q/len;[x,y]=at(C,v);const e=v<0?v*len:v>1?(v-1)*len:0;x+=d0[0]*e;y+=d0[1]*e}
   return {x:x-Math.sin(rad(a))*L,y:y+Math.cos(rad(a))*L,a,sq:g,z:1-.03*g,hot:g}};
  if(!len&&!one){const ax=rad(a),d=31*hs,[x0,y0]=C[0];[[-d,0],[d,Math.PI]].forEach(([o,ph],i)=>out.push({fl:i===0?false:true,fn:t=>{const g=.5+.5*Math.sin(t*2*Math.PI*4+ph),L=6*hs*g;return {x:x0+Math.cos(ax)*o-Math.sin(ax)*L,y:y0+Math.sin(ax)*o+Math.cos(ax)*L,a,sq:g,hot:g}}}))}
  else{add(mk(-1,0));if(!one&&!s.m)add(mk(1,Math.PI),!flip)}
 }else if(k==='q'){
  const gap=Math.min(.5,50*hs/(len||1)),B=(s.r||26)*hs;
  const mk=(off,sg,fl)=>({fl,fn:t=>{const u=t<.5?t*2:2-t*2,[x,y,d]=at(C,off+u*(1-gap)),o=B*sg*Math.sin(t*2*Math.PI*3),n=d+Math.PI/2;return {x:x+Math.cos(n)*o,y:y+Math.sin(n)*o,a}}});
  out.push(mk(0,1,false),mk(gap,-1,true));
 }else if(k==='t'){
  const mk=(sd,ph,fl)=>({fl,fn:(t,mir)=>{const u=t<.5?t*2:2-t*2,[x,y]=at(C,u),q=Math.sin(t*2*Math.PI*9+ph),L=sd*(LARG[s.h]*.62)*hs,c=Math.cos(rad(a)),n=Math.sin(rad(a));return {x:x+c*L,y:y+n*L,a,z:1.07+.09*q,hot:q<-.5?1:0}}});
  if(s.m){add(mk(0,0).fn)}else out.push(mk(-1,0,false),mk(1,Math.PI,true));
 }else if(k==='w'||k==='v'){
  const A=(k==='v'?1.6:s.r||9)*hs,fq=k==='v'?26:10;
  const mk=(pt,ph)=>t=>{const [x,y]=pt(t),d=rad(s.d||0),o=A*Math.sin(t*2*Math.PI*fq+ph);return {x:x+Math.cos(d)*o,y:y+Math.sin(d)*o,a}};
  if(s.p2){const A2=s._p[0],B2=PT(s.p2)[0];out.push({fl:flip,fn:mk(()=>A2,0)},{fl:!flip,fn:t=>({...mk(()=>B2,s.op?Math.PI:0)(t),a:s.a3!=null?s.a3:a})})}
  else add(mk(t=>at(C,t<.5?ease(t*2):ease(2-t*2)),0));
 }else if(k==='x'){
  const mv=c=>t=>{const u=t<.1?0:t<.4?ease((t-.1)/.3):t<.8?1:1-ease((t-.8)/.2),[x,y]=at(c,u);return {x,y,a,hot:u}};
  add(mv(C));if(s.p2)out.push({fl:!flip,fn:t=>({...mv(s._c2||(s._c2=curva(PT(s.p2))))(t),a:s.a3!=null?s.a3:a})});
 }
 return out}
const maoG=(h,extra='')=>`<g class="mao" ${extra}><g class="hot">${MAO[h].hot}</g>${MAO[h].g}</g>`;
function tf(h,st,hs,fl,mir,ax){
 let {x,y,a}=st;if(mir){x=2*ax-x;a=-a}
 const z=(st.z||1)*hs,[cx,cy]=MAO[h].a;return `translate(${f1(x)},${f1(y)}) rotate(${f1(a)}) scale(${(fl?-z:z).toFixed(3)},${z.toFixed(3)}) translate(${-cx},${-cy})`}

/* ---------- Desenho de um movimento ---------- */
function traco(s,P,U,num,dim){
 const hs=s.hs||P.hs,cor='#3d3434',ax=P.ax;let o=s.bg?PANO[s.bg]:'';
 const seta=(C,w=2.6*U,c=cor,dash='')=>{const n=C.length-1,[x,y]=C[n],b=C[Math.max(0,n-5)],g=Math.atan2(y-b[1],x-b[0])*180/Math.PI;
  return `<path d="${dd(C)}" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="${w*2.5}" stroke-linecap="round" stroke-linejoin="round"/><path d="${dd(C)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash?` stroke-dasharray="${dash}"`:''}/><path d="M-3,-5.4 L7.5,0 L-3,5.4Z" transform="translate(${f1(x)},${f1(y)}) rotate(${f1(g)}) scale(${f1(w/2.6*1.35*10)/10})" fill="${c}" stroke="#fff" stroke-width=".9"/>`};
 const faixa=(C,w,op=.34)=>`<path d="${C.length>1?dd(C):`M${C[0]} l.1,0`}" fill="none" stroke="#ea7a48" stroke-opacity="${op}" stroke-width="${f1(w)}" stroke-linecap="round" stroke-linejoin="round"/>`;
 const W=(s.w||LARG[s.h]||40)*hs*.86,lado=mir=>{
  const M=C=>{const q=mir?C.map(([x,y])=>[2*ax-x,y]):C;return q},C=M(s._c);let r='';
  if(s.k==='g')r=faixa(C,W)+seta(C);
  else if(s.k==='r')r=faixa(C,W*.8,.13)+seta(C,2*U,cor,`${f1(5*U)} ${f1(5*U)}`);
  else if(s.k==='c'){const R=(s.r||9)*hs,n=Math.max(3,Math.round((s._c.len||0)/(R*1.5))),Q=[];
   if(!s._c.len){Q.push(...circ(C[0][0],C[0][1],R))}else for(let k=0;k<=n*22;k++){const [x,y]=at(s._c,k/(n*22)),q=2*Math.PI*k/22-Math.PI/2;Q.push([(mir?2*ax-1*(x+R*Math.cos(q)):x+R*Math.cos(q)),y+R*Math.sin(q)])}
   r=faixa(C,W*.7+R*1.6)+seta(Q,2.1*U)}
  else if(s.k==='z'){const n=s._n,A=((s.r||9)*1.9)*hs;r=faixa(C,A*2.2);for(let i=0;i<n;i++){const [x,y,d]=at(C,n>1?i/(n-1):.5);let fa=s.d!=null?rad(mir?180-s.d:s.d):d+Math.PI/2;const v=[Math.cos(fa)*A,Math.sin(fa)*A];r+=seta([[x-v[0],y-v[1]],[x+v[0],y+v[1]]],2*U)+seta([[x,y],[x-v[0],y-v[1]]],2*U)}}
  else if(s.k==='h'){const Q=M(s._p);if(Q.length>1)r+=`<path d="M${Q.map(p=>p.map(f1)).join(' ')}" fill="none" stroke="${cor}" stroke-opacity=".6" stroke-width="${1.6*U}" stroke-dasharray="${f1(4*U)} ${f1(5*U)}"/>`;
   const R=Math.min(W*.5,s.h==='palma'||s.h==='punho'?W*.55:Math.max(13*U,W*.55));Q.forEach(([x,y],i)=>{r+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(R)}" fill="#ea7a48" fill-opacity=".4" stroke="#b1532c" stroke-width="${1.6*U}"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(4*U)}" fill="#b1532c"/>`});
   if(Q.length>1){const a=Q[Q.length-2],b=Q[Q.length-1];r+=''}}
  else if(s.k==='m'||s.k==='q'||s.k==='t'||s.k==='v'){r=faixa(C,W*(s.k==='m'?(s.um?.75:1.15):1.1));if(s._c.len>40*U)r+=seta(C,2*U,cor,`${f1(5*U)} ${f1(5*U)}`)
   if(s.k==='q'){const n=Math.PI/2;[.25,.75].forEach((u,i)=>{const [x,y,d]=at(C,u),L=44*hs*(i?-1:1);r+=seta([[x-Math.cos(d+n)*L,y-Math.sin(d+n)*L],[x+Math.cos(d+n)*L,y+Math.sin(d+n)*L]],2.8*U)})}}
  else if(s.k==='w'){const Q=s.p2?[s._p[0],PT(s.p2)[0]]:s._c;const d=rad(s.d||0),L=30*hs;(s.p2?Q:[at(s._c,.5)]).forEach(([x,y])=>{const X=mir?2*ax-x:x;r+=faixa([[X,y]],W*1.2)+seta([[X,y],[X+Math.cos(d)*L,y+Math.sin(d)*L]],2.4*U)+seta([[X,y],[X-Math.cos(d)*L,y-Math.sin(d)*L]],2.4*U)})}
  else if(s.k==='x'){r=faixa(C,W*.8)+seta(C,3.4*U);if(s.p2){const c=curva(PT(s.p2));r+=faixa(c,W*.8)+seta(c,3.4*U)}}
  return r};
 o+=lado(0);if(s.m)o+=lado(1);
 if(num){const sel=C=>{const [x,y]=C[0],b=C[Math.min(C.length-1,5)],g=C.length>1?Math.atan2(y-b[1],x-b[0]):-Math.PI/2,L=(s.k==='h'||s.k==='c'||s.k==='z'?30:20)*U;return [x+Math.cos(g)*L,y+Math.sin(g)*L]};
  const [x,y]=s.b?PT(s.b)[0]:sel(s._c);o+=`<g class="nb"><circle cx="${f1(x)}" cy="${f1(y)}" r="${11*U}" fill="#ea8a5e" stroke="#3d3434" stroke-width="${1.4*U}"/><text x="${f1(x)}" y="${f1(y)}" dy=".36em" text-anchor="middle" font-family="Hanken Grotesk,sans-serif" font-weight="600" font-size="${13*U}" fill="#3d3434">${num}</text></g>`}
 return o}
const prep=s=>{if(s._c||s.k==='s')return s;s._p=PT(s.p);s._c=s.o?(()=>{const [r,ry,a0]=s.o,c=circ(s._p[0][0],s._p[0][1],r,ry||r,a0==null?-90:a0);c.len=2*Math.PI*r;return c})():curva(s._p);s._n=s.nz||(s._p.length>1?Math.max(2,Math.min(5,Math.round((s._c.len||0)/((s.gz||30)*2)))):1);return s};
const VIVO=[];
let NID=0;
/* lista de movimentos no mesmo desenho, tocados um depois do outro; dentro de cada item, itens com q:1 tocam juntos */
function desenho(rc,lista,opt={}){
 const grp=[];lista.forEach(s=>{if(s.q&&grp.length)grp[grp.length-1].push(s);else grp.push([s])});
 const cena=lista.some(s=>s.k==='s'||s.rc!==lista[0].rc||s.cr!==lista[0].cr);
 if(cena)return desCena(grp,rc,opt);
 const [pk,cr]=(lista[0].rc?RC[lista[0].rc]:RC[rc]),P=PR[pk],vb=(lista[0].cr||cr).split(' ').map(Number),U=Math.max(vb[2],vb[3])/400,id='d'+(++NID),many=grp.length>1;
 let tr='',mh='';const J=[];
 grp.forEach((g,i)=>{tr+=`<g class="tr" data-i="${i}">`;const hs=[];
  g.forEach((s,j)=>{prep(s);tr+=traco(s,P,U,j?0:opt.num===0?0:(opt.num||i+1));maosDe(s,P).forEach(m=>{const h=s.h,q=(m.fn((i?0:DEM[s.k])));hs.push({m,s,h,P});mh+=maoG(h,`data-i="${i}" transform="${tf(h,q,s.hs||P.hs,m.fl,m.mir,P.ax)}"${i?' style="display:none"':''}`)})});
  tr+='</g>';J.push({hs,dur:g.reduce((d,s)=>Math.max(d,(DUR[s.k]||4)*(s.k==='h'?Math.max(1.6,s._p.length):1)*(s.dur||1)),0)})});
 VIVO.push({id,J,many});
 return `<svg class="ill pl dm" id="${id}" viewBox="${vb.join(' ')}" role="img" aria-label="${opt.aria||'Desenho do movimento'}">${P.art()}${tr}<g class="mm">${mh}</g></svg>`}
/* fase mostrada quando a animação está parada */
const DEM={g:.42,r:.42,c:.3,z:.1,h:.3,m:.2,q:.08,t:.1,w:.1,v:.2,x:.3};

/* ---------- Cenas: movimentos de articulação, vistos de lado ---------- */
const PELE='class="cs"';
const membro=(L,J)=>L.map(([a,ra,b,rb])=>`<path class="co" d="${cap(...J[a],ra,...J[b],rb)}"/>`).join('')+L.map(([a,ra,b,rb])=>`<path class="cf" d="${cap(...J[a],ra,...J[b],rb)}"/>`).join('');
const MESA='<rect class="tbt" x="-60" y="210" width="560" height="13" rx="4"/><rect class="tbp" x="40" y="223" width="12" height="90"/><rect class="tbp" x="330" y="223" width="12" height="90"/>';
const JS={cab:[50,186],pes:[70,192],tor:[98,185],cin:[152,188],qua:[206,190],joe:[286,196],tor2:[352,201],sh:[102,184],cot:[152,199],pun:[196,201]};
const tronco=(sup)=>membro([['cab',20,'cab',20],['pes',9,'tor',12],['tor',23,'cin',20],['cin',20,'qua',19]],JS)+(sup?'<path class="cf" d="M46,167 L50,157 L56,167Z"/><path class="co" fill="none" style="fill:none;stroke-width:1.4" d="M45,167.5 L50,157 L56.5,167.5"/>':'<path class="co" style="fill:none;stroke-width:1.4" d="M45,204.5 L50,213 L56,205"/>');
const PSUP=[[354,197,7],[357,172,4.6]],PPRO=[[354,199,6.5],[374,205,4.5]];
const pernaLonge=(sup)=>{const J={...JS,q:[JS.qua[0],JS.qua[1]+1],p1:sup?PSUP[0].slice(0,2):PPRO[0].slice(0,2),p2:sup?PSUP[1].slice(0,2):PPRO[1].slice(0,2)};return `<g opacity=".72">${membro([['q',17,'joe',11],['joe',11,'tor2',6.6],['p1',7,'p2',4.6]],J)}</g>`};
const bracoLado=()=>membro([['sh',8.5,'cot',7],['cot',7,'pun',5]],JS);
const vai=t=>t<.12?0:t<.42?ease((t-.12)/.3):t<.72?1:t<.95?1-ease((t-.72)/.23):0;
const HM=(h,x,y,a,fl,z=.42)=>({h,x,y,a,fl,z});
const cadeira='<rect class="tbt" x="140" y="196" width="122" height="11" rx="3"/><rect class="tbp" x="150" y="206" width="9" height="92"/><rect class="tbp" x="246" y="206" width="9" height="92"/>';
const SENT={hip:[178,184],torx:[190,118],pesc:[196,92],cabe:[203,60],joe:[262,188],torn:[266,284],pe:[292,290],omb:[190,110]};
const sentado=()=>cadeira+membro([['pesc',9,'cabe',12],['cabe',23,'cabe',23],['torx',24,'hip',22],['hip',18,'joe',12],['joe',11,'torn',7],['torn',7,'pe',5]],SENT)+'<path class="cf" d="M224,56 L232,66 L223,68Z"/><path class="co" style="fill:none;stroke-width:1.4" d="M225,55 L232,66 L224,69"/>';
/* cada cena: vb recorte, fundo, L membros móveis, f(t) articulações, maos(J), ar seta do movimento */
const CENA={
 pernaReta:{vb:'20 20 380 300',fundo:()=>MESA+pernaLonge(1)+tronco(1)+bracoLado(),L:[['q',18,'j',12],['j',12,'t',7.4],['t',7.4,'d',5]],
  f(e){const a=-62*e,q=JS.qua,r=p=>rot(p,q,a);return {q,j:r([286,193]),t:r([354,197]),d:r([357,172]),a}},maos:J=>[HM('palma',...rot([336,206],JS.qua,J.a),J.a-62,false),HM('palma',...rot([282,180],JS.qua,J.a),J.a+200,true)],ar:[[374,186],[352,120],[300,68]]},
 joelhoPeito:{vb:'20 20 380 300',fundo:()=>MESA+pernaLonge(1)+tronco(1)+bracoLado(),L:[['q',18,'j',12],['j',12,'t',7.4],['t',7.4,'d',5]],
  f(e){const q=JS.qua,j=rot([286,193],q,-118*e),t0=rot([354,197],q,-118*e),t=rot(t0,j,112*e),d=[t[0]+3-8*e,t[1]-26+6*e];return {q,j,t,d}},maos:J=>[HM('palma',J.j[0]+10,J.j[1]+2,-95,false),HM('palma',J.t[0]+4,J.t[1]+8,-60,true)],ar:[[318,176],[282,104],[214,84]]},
 joelho90:{vb:'150 60 260 205',fundo:()=>MESA+pernaLonge(0)+tronco(0),L:[['q',18,'j',12.5],['j',12.5,'t',7.4],['t',7.4,'d',5]],
  f(e){const q=JS.qua,j=[286,194],r=p=>rot(p,j,-90*e);return {q,j,t:r([354,199]),d:r([356,222].map((v,i)=>i?222-14*(1-e):v)),e}},maos:J=>[HM('palma',J.t[0]+3*J.e+4,J.t[1]+6,-70,false,.4),HM('palma',250,176,175,false,.4)],ar:[[372,186],[350,130],[308,112]]},
 balanca90:{vb:'180 60 230 181',osc:1,fundo:()=>MESA+pernaLonge(0)+tronco(0),L:[['q',18,'j',12.5],['j',12.5,'t',7.4],['t',7.4,'d',5]],
  f(e){const q=JS.qua,j=[286,194],r=p=>rot(p,j,-90+13*e);return {q,j,t:r([354,199]),d:r([356,222]),c:r([322,196]),a:13*e}},maos:J=>[HM('palma',J.c[0]-15,J.c[1],78+J.a,false,.36),HM('palma',J.c[0]+16,J.c[1],-78+J.a,true,.36)],ar:[[262,112],[288,100],[322,112]],dup:1},
 solaMaca:{vb:'180 60 230 181',fundo:()=>MESA+pernaLonge(0)+tronco(0),L:[['q',18,'j',12.5],['j',12.5,'t',7.4],['t',7.4,'d',5]],
  f(e){const q=JS.qua,j=[286,194],r=p=>rot(p,j,-90),t=r([354,199]);return {q,j,t,d:rot(r([356,226]),t,-8+30*e)}},maos:J=>[HM('palma',(J.t[0]+J.d[0])/2+4,(J.t[1]+J.d[1])/2-6,200,false,.36),HM('palma',J.j[0]+14,J.j[1]-44,-80,true,.36)],ar:[[336,104],[342,120],[334,136]]},
 calcanharGluteo:{vb:'140 50 270 213',fundo:()=>MESA+pernaLonge(0)+tronco(0),L:[['q',18,'j',12.5],['j',12.5,'t',7.4],['t',7.4,'d',5]],
  f(e){const q=JS.qua,j=[286,194],r=p=>rot(p,j,-128*e);return {q,j,t:r([354,199]),d:r([356,222].map((v,i)=>i?222-14*(1-e):v))}},maos:J=>[HM('palma',J.t[0]+8,J.t[1]-2,-105,false,.4),HM('palma',212,172,170,true,.4)],ar:[[374,184],[340,112],[262,106]]},
 peCima:{vb:'226 100 190 150',fundo:()=>MESA+membro([['qua',18,'joe',12],['joe',12.5,'tor2',7.4]],JS),L:[['t',7.6,'d',5]],
  f(e){const t=[354,197];return {t,d:rot([360,166],t,12-34*e)}},maos:J=>[HM('palma',J.d[0]+7,J.d[1]+10,-28,false,.36),HM('palma',338,203,-95,true,.36)],ar:[[384,158],[368,142],[344,146]]},
 pePonta:{vb:'226 100 190 150',fundo:()=>MESA+membro([['qua',18,'joe',12],['joe',12.5,'tor2',7.4]],JS),L:[['t',7.6,'d',5]],
  f(e){const t=[354,197];return {t,d:rot([360,166],t,-8+62*e)}},maos:J=>[HM('palma',J.d[0]-7,J.d[1]+4,125,false,.36),HM('palma',338,203,-95,true,.36)],ar:[[358,144],[384,150],[398,176]]},
 punhoTras:{vb:'0 20 400 300',fundo:()=>'<rect class="tbt" x="-40" y="214" width="260" height="16" rx="5"/>',L:[['c',32,'p',19],['p',18,'m',20],['m',14,'d1',9],['m',12,'g',8]],
  f(e){const p=[230,176],r=q=>rot(q,p,-62*e);return {c:[40,176],p,m:r([276,176]),d1:r([336,178]),g:r([296,146])}},maos:J=>[HM('palma',(J.m[0]+J.d1[0])/2,(J.m[1]+J.d1[1])/2+16,J.d1[1]<150?-20:-50,false,.85),HM('palma',150,150,95,false,.85)],ar:[[362,190],[352,110],[296,70]]},
 punhoFrente:{vb:'0 20 400 300',fundo:()=>'<rect class="tbt" x="-40" y="214" width="260" height="16" rx="5"/>',L:[['c',32,'p',19],['p',18,'m',20],['m',14,'d1',9],['m',12,'g',8]],
  f(e){const p=[230,176],r=q=>rot(q,p,64*e);return {c:[40,176],p,m:r([276,176]),d1:r([336,178]),g:r([296,146])}},maos:J=>[HM('palma',(J.m[0]+J.d1[0])/2+6,(J.m[1]+J.d1[1])/2-12,-130,true,.85),HM('palma',150,150,95,false,.85)],ar:[[362,164],[356,230],[306,276]]},
 abreTorax:{vb:'70 10 260 205',fundo:sentado,L:[['s',10.5,'c',8.5],['c',8.5,'m',6]],
  f(e){return {s:SENT.omb,c:[lerp(244,146,e),lerp(84,74,Math.sin(e*Math.PI/2))],m:[lerp(196,186,e),72]}},maos:J=>[HM('palma',J.c[0]+3,J.c[1]+2,55,false,.44)],ar:[[262,68],[206,18],[140,48]]},
 triceps:{vb:'70 -20 260 205',fundo:sentado,L:[['s',10.5,'c',8.5],['c',8.5,'m',6]],
  f(e){const c=rot([196,46],SENT.omb,8-26*e);return {s:SENT.omb,c,m:[lerp(182,176,e),lerp(82,92,e)]}},maos:J=>[HM('palma',J.c[0]-4,J.c[1]+4,70,false,.44)],ar:[[222,26],[190,10],[152,30]]},
 ombroRoda:{vb:'0 40 320 252',loop:1,fundo:()=>MESA+pernaLonge(1)+tronco(1),L:[['s',9.5,'c',8],['c',7.6,'p',5.4]],
  f(e){const s=[102,180],a=2*Math.PI*e,c=[s[0]+22+30*Math.cos(a),s[1]-40+22*Math.sin(a)],p=[c[0]+34+8*Math.cos(a),c[1]-22+6*Math.sin(a)];return {s,c,p}},maos:J=>[HM('palma',J.p[0]+2,J.p[1]+4,-60,false,.42),HM('palma',94,172,110,false,.42)],ar:circ(136,122,58,46,-60,.86)},
 cabecaLado:{vb:'250 -40 800 640',img:1,fundo:()=>'',
  mv:e=>dobra('dl','costas',1300,1349,DOBRA.nuca,26*e),f:e=>({e}),maos:J=>{const p=rot([565,130],[650,385],26*J.e);return [HM('palma',...p,60+26*J.e,false,2.3),HM('palma',330,520,168,false,2.3)]},ar:[[640,-14],[800,30],[900,170]]},
 cabecaGira:{vb:'-40 -40 480 480',osc:1,fundo:()=>'<rect class="tbt" x="-60" y="60" width="520" height="460" opacity=".55"/><rect class="tbp" x="16" y="6" width="368" height="330" rx="70"/>',
  mv:e=>rostoGirado(42*e),f:e=>({e}),maos:J=>[HM('palma',62+14*J.e,226,176+6*J.e,false,1.3),HM('palma',338+14*J.e,226,-176+6*J.e,true,1.3)],ar:[[120,-6],[200,-24],[280,-6]],dup:1},
 cabecaFlexao:{vb:'-160 -170 1400 1400',img:1,fundo:()=>`<rect class="tbt" x="-300" y="1200" width="2000" height="56" rx="14"/>`,
  mv:e=>`<g transform="translate(0,1229) rotate(-90)">${dobra('df','cabeca',1229,1280,DOBRA.perfil,30*e)}</g>`,f:e=>({e}),maos:J=>[HM('palma',...rot([360,1110],[1000,790],30*J.e),84+30*J.e,false,3.5)],ar:[[-60,640],[-30,260],[230,20]]},
 torcao:{vb:'20 130 1020 1000',img:1,fundo:()=>`<g clip-path="url(#ctr)">${im('corpo-frente',1055,1491)}</g><g clip-path="url(#cpe)">${im('corpo-frente',1055,1491)}</g>`,g:1,L:[['q',74,'j',50],['j',50,'t',32],['t',30,'d',22]],
  f(e){const q=[456,752],j=[lerp(440,706,e),lerp(1010,936,e)],t=[lerp(470,700,e),lerp(1130,1150,e)];return {q,j,t,d:[t[0]+6,t[1]+66]}},maos:J=>[HM('palma',J.j[0]-20,J.j[1]-6,70,false,1.35),HM('palma',352,290,40,false,1.35)],ar:[[380,1000],[560,880],[770,890]]}
};
function desCena(grp,rc,opt){
 /* cada passo é um quadro próprio: uma cena de articulação ou uma prancha comum */
 const id='d'+(++NID),many=grp.length>1,rcDe=s=>RC[s.rc||rc],vbDe=s=>s.k==='s'?CENA[s.cena].vb:s.cr||rcDe(s)[1],vb0=vbDe(grp[0][0]),[X,Y,LW,LH]=vb0.split(' ');let h='';const J=[];
 grp.forEach((g,i)=>{const s=g[0],vb=vbDe(s),U=Math.max(...vb.split(' ').slice(2).map(Number))/400,num=opt.num===0?0:opt.num||i+1;
  h+=`<svg x="${X}" y="${Y}" width="${LW}" height="${LH}" viewBox="${vb}" class="cn1" data-i="${i}"${i?' style="display:none"':''}>`;
  if(s.k!=='s'){const P=PR[rcDe(s)[0]],hs=[];let mh='';h+=P.art();
   g.forEach((q,j)=>{prep(q);h+=traco(q,P,U,j?0:num);maosDe(q,P).forEach(m=>{hs.push({m,s:q,h:q.h,P});mh+=maoG(q.h,`transform="${tf(q.h,m.fn(DEM[q.k]),q.hs||P.hs,m.fl,m.mir,P.ax)}"`)})});
   h+=`<g class="mm">${mh}</g></svg>`;J.push({hs,dur:(DUR[s.k]||4)*(s.k==='h'?Math.max(1.6,s._p.length):1)*(s.dur||1)});return}
  const c=CENA[s.cena],Jt=c.f(c.loop?.1:c.osc?.6:.7),C=curva(c.ar),[x,y]=C[0];
  h+=`${c.fundo()}<g class="mv">${cenaMv(c,Jt)}</g>${setaArt(C,U,c.dup)}<g class="mm">${c.maos(Jt).map(m=>maoG(m.h,`transform="${tf(m.h,{...m,z:1},m.z,m.fl)}"`)).join('')}</g>${num?`<circle cx="${f1(x)}" cy="${f1(y)}" r="${11*U}" fill="#ea8a5e" stroke="#3d3434" stroke-width="${1.4*U}"/><text x="${f1(x)}" y="${f1(y)}" dy=".36em" text-anchor="middle" font-family="Hanken Grotesk,sans-serif" font-weight="600" font-size="${13*U}" fill="#3d3434">${num}</text>`:''}</svg>`;
  J.push({c,dur:c.loop?4.5:5.4})});
 VIVO.push({id,J,many,cena:1});
 return `<svg class="ill pl dm" id="${id}" viewBox="${vb0}" role="img" aria-label="${opt.aria||'Desenho do movimento'}">${h}</svg>`}
/* pescoço que se curva: a ilustração é fatiada na zona da dobra e cada fatia gira um pouco mais que a de baixo */
const DOBRA={nuca:{cx:650,y0:405,y1:285,s:0,n:22},perfil:{cx:500,y0:1050,y1:840,s:.3,n:30}};
function dobraClips(id,d){
 const H=(d.y0-d.y1)/d.n,at=(y,x)=>f1(y+(x-d.cx)*d.s),faixa=(k,a,b)=>`<clipPath id="${id}${k}"><path d="M-200,${at(a,-200)} L1600,${at(a,1600)} L1600,${at(b,1600)} L-200,${at(b,-200)}Z"/></clipPath>`;
 let h=faixa(0,d.y0-H,3000);
 for(let k=1;k<=d.n;k++)h+=faixa(k,k===d.n?-2000:d.y0-(k+1)*H,d.y0-(k-1)*H+H);
 return h;
}
function dobra(id,img,w,hh,d,ang){
 const H=(d.y0-d.y1)/d.n,g=im(img,w,hh);let t='',h=`<g clip-path="url(#${id}0)">${g}</g>`;
 for(let k=1;k<=d.n;k++){t+=`rotate(${(ang/d.n).toFixed(3)} ${d.cx} ${f1(d.y0-(k-.5)*H)}) `;h+=`<g transform="${t}"><g clip-path="url(#${id}${k})">${g}</g></g>`}
 return h;
}
/* rosto visto de frente, girando para os lados: cada traço anda sobre a curva da cabeça */
function rostoGirado(ang){
 const a=ang*Math.PI/180,R=118,X=x=>200+R*Math.sin(Math.max(-1.5,Math.min(1.5,Math.asin(Math.max(-1,Math.min(1,(x-200)/R)))+a))),
  m=(d,dx=0)=>d.replace(/(-?[\d.]+),(-?[\d.]+)/g,(_,x,y)=>f1(X(+x)+dx)+','+y),dz=20*Math.sin(a),
  orelha=l=>`<path class="cs" transform="translate(${f1((l?1:-1)*150*(1-Math.cos(a)))},0)" d="${l?'M88,222 C70,212 66,236 72,262 C76,284 88,292 94,282Z':'M312,222 C330,212 334,236 328,262 C324,284 312,292 306,282Z'}"/>`;
 return `<path class="cs" d="M150,350 C152,410 140,432 40,452 C0,462 -20,480 -40,520 L440,520 C420,480 400,462 360,452 C260,432 248,410 250,350Z"/>${orelha(a<0)}
  <path d="M200,42 C126,42 86,96 86,180 C86,256 100,318 132,366 C156,402 180,416 200,416 C220,416 244,402 268,366 C300,318 314,256 314,180 C314,96 274,42 200,42Z" fill="url(#pele)" stroke="#9a7763" stroke-width="1.6"/>
  <path d="M86,190 C76,88 122,34 200,34 C278,34 324,88 314,190 L${m('312,196 C306,150 292,122 268,108 C226,94 174,94 132,108 C108,122 94,150 88,196')}Z" fill="#a98b7b" stroke="#80675a" stroke-width="1.4"/>
  <g fill="none" stroke="#8a6a58" stroke-linecap="round"><path stroke-width="5" stroke-opacity=".55" d="${m('M122,200 Q146,186 176,197 M278,200 Q254,186 224,197')}"/><path stroke-width="2.4" d="${m('M126,230 Q148,243 172,231 M274,230 Q252,243 228,231')}"/><path stroke-width="1.8" d="${m('M190,214 Q188,262 180,284 Q182,298 192,294 Q200,302 208,294 Q218,298 220,284 Q212,262 210,214',dz)}" stroke-opacity=".7"/></g>
  <path d="${m('M160,338 Q184,324 200,331 Q216,324 240,338 Q218,360 200,360 Q182,360 160,338Z',dz*.4)}" fill="#dba08a" stroke="#a87560" stroke-width="1.2"/><path d="${m('M162,338 Q200,344 238,338',dz*.4)}" fill="none" stroke="#a87560" stroke-width="1.2"/>${orelha(a>=0)}`;
}
/* os recortes ficam fora dos quadros: dentro de um quadro escondido o navegador os ignora */
document.body.insertAdjacentHTML('beforeend',`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><clipPath id="ctr"><path d="M0,0 H1055 V900 H690 V735 H366 V900 H0Z"/></clipPath><clipPath id="cpe"><rect x="528" y="735" width="300" height="760"/></clipPath>${dobraClips('dl',DOBRA.nuca)}${dobraClips('df',DOBRA.perfil)}</defs></svg>`);
function cenaMv(c,J){return (c.mv?c.mv(J.e):'')+(c.L?`<g${c.g?' class="gr"':''}>${membro(c.L,J)}</g>`:'')+(c.ex?c.ex(J):'')}
function setaArt(C,U,dup){const pt=(a,b)=>{const g=Math.atan2(a[1]-b[1],a[0]-b[0])*180/Math.PI;return `<path d="M-3,-5.4 L7.5,0 L-3,5.4Z" transform="translate(${f1(a[0])},${f1(a[1])}) rotate(${f1(g)}) scale(${f1(1.5*U*10)/10})" fill="#d9632f" stroke="#fff" stroke-width=".8"/>`},n=C.length-1;
 return `<path d="${dd(C)}" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="${8*U}" stroke-linecap="round"/><path d="${dd(C)}" fill="none" stroke="#d9632f" stroke-width="${3.6*U}" stroke-linecap="round" stroke-dasharray="${8*U} ${6*U}"/>${pt(C[n],C[n-5])}${dup?pt(C[0],C[5]):''}`}

/* ---------- Animação ---------- */
const calmo=matchMedia('(prefers-reduced-motion: reduce)');
let parado=calmo.matches,raf=0,visto=new Set(),obs=null,ouvinte=null;
function quadro(v,T){
 const tot=v.J.reduce((a,j)=>a+j.dur,0);let t=T%tot,i=0;while(t>v.J[i].dur&&i<v.J.length-1){t-=v.J[i].dur;i++}
 const J=v.J[i],ph=Math.min(1,t/J.dur);
 if(v.i!==i){v.i=i;
  if(v.cena){v.el.querySelectorAll('.cn1').forEach(e=>e.style.display=+e.dataset.i===i?'':'none');v.at=[...v.el.querySelectorAll('.cn1')[i].querySelectorAll('.mao')];v.hot=v.at.map(e=>e.querySelector('.hot'))}
  else{v.ms=[...v.el.querySelectorAll('.mao')];v.ms.forEach(e=>e.style.display=+e.dataset.i===i?'':'none');v.at=v.ms.filter(e=>+e.dataset.i===i);v.hot=v.at.map(e=>e.querySelector('.hot'));
   if(v.many)v.el.querySelectorAll('.tr').forEach(e=>e.classList.toggle('off',+e.dataset.i!==i))}
  if(v.many&&v.cb)v.cb(i)}
 if(J.c){const c=J.c,e=c.loop?ph:c.osc?Math.sin(ph*4*Math.PI):vai(ph),q=c.f(e),r=v.el.querySelectorAll('.cn1')[i];r.querySelector('.mv').innerHTML=cenaMv(c,q);const m=r.querySelector('.mm').children;c.maos(q).forEach((h,k)=>m[k].setAttribute('transform',tf(h.h,{...h,z:1},h.z,h.fl)));return}
 J.hs.forEach((h,k)=>{const q=h.m.fn(ph),e=v.at[k];e.setAttribute('transform',tf(h.h,q,h.s.hs||h.P.hs,h.m.fl,h.m.mir,h.P.ax));e.setAttribute('opacity',q.o==null?1:f1(q.o*10)/10);
  if(q.hot!=null)v.hot[k].style.opacity=.35+.65*q.hot;if(q.sq!=null){const th=e.querySelector('.th');if(th)th.setAttribute('transform',`rotate(${f1(17*q.sq)} 40 92)`)}})}
function laco(now){raf=0;if(parado)return;for(const v of VIVO){if(!v.el||!visto.has(v.el))continue;if(v.t0==null)v.t0=now-(v.T||0)*1000;v.T=(now-v.t0)/1000;quadro(v,v.T)}
 raf=requestAnimationFrame(laco)}
const solta=()=>{if(!raf&&!parado)raf=requestAnimationFrame(laco)};
return {
 RC,PR,MAO,desenho,DUR,
 /* começa página nova: esquece os desenhos da anterior */
 limpa(){VIVO.length=0;visto=new Set();if(obs)obs.disconnect();cancelAnimationFrame(raf);raf=0},
 liga(raiz,cb){
  VIVO.forEach((v,i)=>{v.el=raiz.querySelector('#'+v.id);v.i=null;if(i===0)v.cb=cb});
  obs=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?visto.add(e.target):visto.delete(e.target))},{rootMargin:'80px'});
  VIVO.forEach(v=>v.el&&obs.observe(v.el));solta()},
 /* mostra um passo no desenho grande */
 vaiPara(i){const v=VIVO[0];if(!v)return;let T=0;for(let k=0;k<i;k++)T+=v.J[k].dur;v.T=T+(parado?v.J[i].dur*.35:0.01);v.t0=null;if(parado)quadro(v,v.T)},
 get parado(){return parado},
 pausa(p){parado=p;if(p){cancelAnimationFrame(raf);raf=0}else{VIVO.forEach(v=>v.t0=null);solta()}},
 /* mão grande, com a área de contato destacada */
 mao(h,duas){const one=(k,x)=>`<g transform="${x}"><g class="hot">${MAO[k].hot}</g>${MAO[k].g}</g>`;
  const vb=h==='antebraco'?'-66 -42 236 152':h==='cotovelo'?'-85 -28 190 142':duas?'-34 -14 262 176':'-62 -14 224 168';
  return `<svg class="ill pl" viewBox="${vb}" role="img" aria-label="Posição da mão">${duas?one(h,'translate(88,0) scale(-1,1)')+one(h,'translate(106,0)'):one(h,'')}</svg>`},
 /* cliente na maca e onde o terapeuta fica, visto de cima */
 lugar(pos,v,reg){
  const F=pos==='s',T={cab:[529,-150,180],cabS:[529,-150,180],lat:[1120,520,-90],quadril:[1120,830,-35],perna:[1120,1180,-35],pes:[529,1640,0],coxa:[1120,900,-90],pant:[1120,1230,-90],ombro:[1120,330,-90]}[v]||[1120,830,-35];
  const R=reg.map(([x,y,a,b])=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="#ea7a48" fill-opacity=".5"/>`).join('');
  return `<svg class="ill pl" viewBox="-440 -290 1960 1950" role="img" aria-label="Cliente na maca e posição do terapeuta, vistos de cima">
   <rect x="110" y="-30" width="838" height="1550" rx="60" fill="#e9ddcf" stroke="#b9a797" stroke-width="7"/>${F?'<rect x="380" y="-6" width="300" height="190" rx="60" fill="#fffdf8" stroke="#c9b8a8" stroke-width="5"/>':'<ellipse cx="529" cy="84" rx="118" ry="112" fill="none" stroke="#b9a797" stroke-width="34"/>'}
   ${im(F?'corpo-frente':'corpo-costas',F?1055:1058,1491)}${R}
   <g transform="translate(${T[0]},${T[1]}) rotate(${T[2]})"><path d="M0,-196 L34,-140 L10,-146 L10,-100 L-10,-100 L-10,-146 L-34,-140Z" fill="#4c6a4a"/><path d="M-150,30 C-160,-40 -120,-80 -84,-104 L-52,-86 C-84,-54 -96,-30 -92,20Z M150,30 C160,-40 120,-80 84,-104 L52,-86 C84,-54 96,-30 92,20Z" fill="#cf9270" stroke="#5d3b2c" stroke-width="6"/><ellipse cx="0" cy="22" rx="158" ry="72" fill="#779b74" stroke="#4c6a4a" stroke-width="7"/><circle cx="0" cy="0" r="66" fill="#5b4439" stroke="#3d2c24" stroke-width="6"/></g>
   <g font-family="Hanken Grotesk,sans-serif" font-size="78" font-weight="500" fill="#584d4d"><text x="${T[0]>900?T[0]+200:T[0]+220}" y="${T[1]+26}">Você</text><text x="60" y="${F?80:80}" text-anchor="end">Cliente</text><text x="60" y="${170}" text-anchor="end" font-size="62" fill="#766a66">${F?'barriga para cima':'de bruços'}</text></g></svg>`},
 sentado(){return `<svg class="ill pl" viewBox="40 0 330 310" role="img" aria-label="Cliente sentado, terapeuta em pé atrás">${sentado()}${membro([['a',10,'b',8],['b',8,'c',6]],{a:[190,112],b:[218,160],c:[256,176]})}<g font-family="Hanken Grotesk,sans-serif" font-size="13" font-weight="500" fill="#584d4d"><text x="270" y="60">Cliente sentado</text><text x="52" y="34">Você, atrás</text></g><g transform="translate(92,86)"><circle r="21" cy="-24" fill="#5b4439"/><path d="M-22,2 Q0,-8 22,2 L24,150 L-24,150Z" fill="#779b74" stroke="#4c6a4a" stroke-width="1.6"/><path d="M-20,150 L-18,212 M18,150 L18,212" stroke="#4c6a4a" stroke-width="16"/></g></svg>`}
};
})();
