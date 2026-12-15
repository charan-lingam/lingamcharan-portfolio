import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import './App.css'
import photo from './assets/me.webp'
import collegeImg from '../aboutme/collegelogo.png'
import instaImg from '../aboutme/insta.png'
import aiImg from '../aboutme/ai.jpeg'
import tapeoutxImg from '../aboutme/tapeoutx.jpeg'
import videoEditorImg from '../aboutme/videoeditor.jpeg'
import pointingImg from '../aboutme/editor/avatar_pointing_out.webp'

// Cursive "hello" handwriting path (smoothed), running from the left edge (x=0) to the right edge (x=1600)
const HELLO_PATH = "M 0.00 360.51 C 2.96 360.01, 11.83 358.50, 17.75 357.52 C 23.67 356.54, 29.59 355.56, 35.52 354.64 C 41.44 353.71, 47.38 352.82, 53.32 351.98 C 59.26 351.14, 65.21 350.35, 71.16 349.60 C 77.11 348.86, 83.07 348.15, 89.03 347.49 C 95.00 346.83, 100.97 346.21, 106.94 345.64 C 112.91 345.06, 118.89 344.53, 124.87 344.05 C 130.85 343.57, 136.83 343.13, 142.82 342.74 C 148.80 342.35, 154.79 342.01, 160.79 341.71 C 166.78 341.41, 172.77 341.16, 178.77 340.96 C 184.77 340.77, 190.77 340.62, 196.76 340.52 C 202.76 340.42, 208.76 340.36, 214.76 340.37 C 220.76 340.37, 226.76 340.42, 232.76 340.52 C 238.76 340.63, 244.76 340.78, 250.75 341.00 C 256.75 341.21, 262.74 341.47, 268.73 341.79 C 274.72 342.11, 280.71 342.48, 286.70 342.91 C 292.68 343.34, 298.66 343.83, 304.63 344.38 C 310.61 344.92, 316.58 345.52, 322.54 346.17 C 328.51 346.83, 334.46 347.55, 340.41 348.32 C 346.36 349.09, 352.31 349.92, 358.24 350.79 C 364.18 351.66, 370.12 352.52, 376.03 353.54 C 381.93 354.55, 387.81 355.85, 393.69 356.89 C 399.57 357.94, 405.51 359.56, 411.31 359.81 C 417.12 360.05, 423.14 359.98, 428.53 358.36 C 433.92 356.73, 439.07 353.56, 443.65 350.06 C 448.24 346.55, 452.26 341.88, 456.04 337.31 C 459.81 332.74, 463.15 327.71, 466.30 322.64 C 469.45 317.56, 472.11 312.17, 474.94 306.89 C 477.77 301.61, 480.40 296.20, 483.30 290.96 C 486.21 285.72, 489.31 280.59, 492.39 275.44 C 495.47 270.29, 498.71 265.24, 501.76 260.08 C 504.81 254.91, 507.82 249.72, 510.67 244.45 C 513.53 239.18, 516.41 233.89, 518.88 228.45 C 521.35 223.01, 523.71 217.49, 525.48 211.81 C 527.26 206.13, 528.64 200.22, 529.52 194.38 C 530.40 188.53, 531.36 182.10, 530.75 176.74 C 530.15 171.39, 528.97 165.34, 525.91 162.26 C 522.84 159.17, 517.23 157.88, 512.37 158.23 C 507.51 158.58, 501.33 161.26, 496.75 164.36 C 492.17 167.46, 488.11 172.07, 484.88 176.82 C 481.66 181.57, 479.52 187.33, 477.40 192.87 C 475.28 198.41, 473.68 204.26, 472.18 210.05 C 470.68 215.84, 469.47 221.72, 468.40 227.61 C 467.34 233.51, 466.66 239.48, 465.78 245.41 C 464.89 251.34, 464.06 257.28, 463.09 263.20 C 462.12 269.12, 461.01 275.02, 459.96 280.92 C 458.91 286.83, 457.82 292.73, 456.78 298.64 C 455.74 304.55, 454.72 310.46, 453.71 316.38 C 452.70 322.29, 451.70 328.21, 450.72 334.13 C 449.74 340.04, 448.77 345.97, 447.83 351.89 C 446.90 357.82, 445.98 363.75, 445.10 369.68 C 444.22 375.62, 443.32 381.65, 442.53 387.50 C 441.75 393.35, 440.69 400.26, 440.40 404.78 C 440.10 409.30, 439.89 414.26, 440.75 414.61 C 441.61 414.96, 443.65 410.82, 445.57 406.87 C 447.50 402.92, 449.99 396.34, 452.29 390.92 C 454.59 385.51, 456.93 379.86, 459.39 374.39 C 461.85 368.92, 464.39 363.48, 467.06 358.12 C 469.73 352.75, 472.32 347.28, 475.41 342.21 C 478.51 337.14, 481.66 331.96, 485.63 327.69 C 489.60 323.42, 494.27 319.61, 499.24 316.57 C 504.20 313.53, 509.91 310.97, 515.44 309.46 C 520.98 307.96, 527.19 306.72, 532.44 307.55 C 537.70 308.38, 543.12 310.88, 546.99 314.44 C 550.86 317.99, 553.94 323.63, 555.65 328.88 C 557.37 334.13, 557.77 340.27, 557.27 345.94 C 556.77 351.61, 554.37 357.28, 552.66 362.91 C 550.95 368.55, 548.08 374.07, 547.01 379.75 C 545.94 385.43, 545.34 391.49, 546.26 396.98 C 547.19 402.47, 549.38 408.63, 552.56 412.70 C 555.74 416.78, 560.53 420.34, 565.34 421.42 C 570.15 422.49, 576.20 421.00, 581.40 419.14 C 586.61 417.27, 591.97 413.78, 596.59 410.21 C 601.20 406.64, 605.42 402.31, 609.10 397.73 C 612.78 393.15, 615.55 387.40, 618.66 382.72 C 621.76 378.04, 624.72 371.75, 627.72 369.64 C 630.73 367.53, 634.05 367.75, 636.69 370.06 C 639.32 372.36, 640.66 379.71, 643.55 383.45 C 646.45 387.19, 649.83 391.62, 654.06 392.52 C 658.30 393.42, 664.16 391.25, 668.95 388.85 C 673.75 386.45, 678.75 382.26, 682.82 378.11 C 686.90 373.96, 690.56 369.06, 693.42 363.97 C 696.29 358.89, 698.82 353.14, 699.99 347.60 C 701.16 342.07, 701.80 335.88, 700.45 330.75 C 699.11 325.63, 695.81 320.31, 691.92 316.85 C 688.04 313.40, 682.21 310.55, 677.15 310.02 C 672.08 309.49, 666.28 311.15, 661.52 313.68 C 656.75 316.22, 652.29 320.80, 648.56 325.22 C 644.82 329.63, 641.52 334.85, 639.10 340.16 C 636.67 345.46, 634.95 351.29, 634.01 357.06 C 633.06 362.82, 632.81 368.97, 633.45 374.74 C 634.08 380.52, 635.44 386.47, 637.80 391.70 C 640.16 396.93, 643.65 401.94, 647.61 406.14 C 651.56 410.34, 656.46 414.10, 661.52 416.89 C 666.58 419.68, 672.31 421.77, 677.99 422.88 C 683.66 423.99, 689.79 424.14, 695.58 423.55 C 701.37 422.96, 707.33 421.55, 712.72 419.37 C 718.10 417.19, 723.23 414.01, 727.91 410.47 C 732.59 406.93, 736.75 402.50, 740.80 398.13 C 744.84 393.76, 748.59 389.02, 752.19 384.24 C 755.78 379.46, 759.12 374.47, 762.39 369.45 C 765.67 364.43, 768.70 359.25, 771.83 354.13 C 774.97 349.02, 778.08 343.89, 781.21 338.77 C 784.34 333.65, 787.48 328.54, 790.61 323.42 C 793.74 318.30, 796.85 313.17, 799.98 308.05 C 803.10 302.93, 806.23 297.81, 809.35 292.68 C 812.47 287.56, 815.59 282.43, 818.70 277.30 C 821.81 272.17, 824.92 267.04, 828.02 261.90 C 831.12 256.77, 834.37 251.71, 837.32 246.50 C 840.28 241.29, 843.23 236.07, 845.76 230.65 C 848.28 225.24, 850.55 219.66, 852.48 214.01 C 854.40 208.37, 856.36 202.54, 857.31 196.78 C 858.26 191.03, 859.17 184.85, 858.17 179.48 C 857.16 174.11, 854.68 168.23, 851.28 164.58 C 847.89 160.93, 842.34 157.76, 837.81 157.58 C 833.27 157.40, 828.08 160.18, 824.07 163.49 C 820.06 166.81, 816.71 172.61, 813.72 177.47 C 810.73 182.32, 808.39 187.26, 806.14 192.60 C 803.89 197.94, 801.86 203.76, 800.20 209.50 C 798.55 215.23, 797.39 221.14, 796.21 227.01 C 795.04 232.88, 794.07 238.81, 793.15 244.74 C 792.23 250.67, 791.47 256.62, 790.68 262.56 C 789.90 268.51, 789.23 274.48, 788.44 280.42 C 787.65 286.37, 786.80 292.31, 785.92 298.24 C 785.03 304.18, 784.12 310.11, 783.13 316.02 C 782.14 321.94, 781.16 327.86, 779.99 333.74 C 778.83 339.62, 777.37 345.45, 776.13 351.31 C 774.88 357.16, 773.17 363.00, 772.51 368.86 C 771.84 374.72, 771.34 380.76, 772.15 386.46 C 772.96 392.17, 774.72 398.13, 777.39 403.09 C 780.05 408.06, 783.78 413.22, 788.13 416.25 C 792.47 419.27, 798.13 421.09, 803.46 421.26 C 808.79 421.43, 814.81 419.47, 820.10 417.28 C 825.39 415.08, 830.60 411.71, 835.22 408.09 C 839.84 404.47, 843.94 400.05, 847.83 395.56 C 851.71 391.07, 855.06 386.03, 858.54 381.15 C 862.02 376.28, 865.36 371.28, 868.71 366.31 C 872.06 361.33, 875.40 356.34, 878.65 351.31 C 881.91 346.27, 885.10 341.19, 888.26 336.09 C 891.41 330.98, 894.52 325.85, 897.59 320.70 C 900.67 315.55, 903.67 310.35, 906.71 305.18 C 909.74 300.00, 912.75 294.81, 915.81 289.65 C 918.87 284.49, 921.99 279.36, 925.06 274.21 C 928.13 269.06, 931.22 263.91, 934.25 258.73 C 937.27 253.55, 940.29 248.36, 943.23 243.13 C 946.16 237.91, 949.28 232.75, 951.87 227.37 C 954.46 222.00, 956.98 216.54, 958.76 210.89 C 960.55 205.24, 961.86 199.30, 962.57 193.46 C 963.28 187.62, 963.94 181.15, 963.05 175.85 C 962.15 170.54, 960.51 164.66, 957.18 161.65 C 953.86 158.64, 948.06 157.43, 943.11 157.81 C 938.16 158.19, 932.00 160.77, 927.50 163.91 C 923.01 167.05, 919.16 171.80, 916.16 176.66 C 913.16 181.51, 911.39 187.43, 909.51 193.05 C 907.62 198.68, 906.26 204.59, 904.84 210.41 C 903.43 216.23, 902.14 222.10, 901.01 227.98 C 899.88 233.87, 898.96 239.80, 898.04 245.73 C 897.12 251.66, 896.31 257.60, 895.49 263.55 C 894.67 269.49, 893.94 275.44, 893.13 281.39 C 892.31 287.33, 891.55 293.28, 890.60 299.21 C 889.65 305.13, 888.55 311.02, 887.43 316.91 C 886.31 322.81, 884.97 328.66, 883.88 334.56 C 882.78 340.45, 881.73 346.36, 880.86 352.29 C 880.00 358.22, 879.13 364.20, 878.68 370.14 C 878.23 376.08, 877.48 382.22, 878.15 387.93 C 878.82 393.64, 880.01 399.60, 882.68 404.41 C 885.36 409.22, 889.66 413.80, 894.21 416.80 C 898.76 419.79, 904.68 422.09, 909.98 422.37 C 915.28 422.65, 921.02 420.94, 926.00 418.49 C 930.98 416.05, 935.50 411.69, 939.85 407.70 C 944.19 403.72, 948.23 399.15, 952.09 394.59 C 955.94 390.02, 959.41 385.13, 962.97 380.33 C 966.53 375.53, 969.63 370.34, 973.44 365.78 C 977.25 361.22, 981.34 356.87, 985.82 352.98 C 990.30 349.09, 995.33 345.77, 1000.29 342.44 C 1005.26 339.11, 1010.53 336.17, 1015.61 333.01 C 1020.70 329.86, 1026.30 326.71, 1030.81 323.51 C 1035.32 320.31, 1041.04 316.30, 1042.68 313.80 C 1044.32 311.30, 1043.50 309.06, 1040.67 308.52 C 1037.84 307.98, 1030.95 309.18, 1025.70 310.55 C 1020.44 311.92, 1014.24 313.95, 1009.15 316.74 C 1004.06 319.52, 999.18 323.09, 995.17 327.25 C 991.15 331.40, 987.73 336.49, 985.06 341.67 C 982.39 346.85, 980.37 352.61, 979.15 358.33 C 977.93 364.05, 977.45 370.15, 977.74 375.97 C 978.04 381.80, 978.93 387.94, 980.92 393.28 C 982.92 398.62, 985.88 403.92, 989.71 408.03 C 993.53 412.15, 998.69 415.49, 1003.87 417.95 C 1009.05 420.41, 1015.03 421.98, 1020.80 422.79 C 1026.56 423.60, 1032.67 423.53, 1038.47 422.80 C 1044.28 422.08, 1050.22 420.59, 1055.64 418.42 C 1061.06 416.24, 1066.37 413.30, 1070.99 409.75 C 1075.61 406.21, 1079.86 401.81, 1083.34 397.13 C 1086.81 392.46, 1089.88 387.14, 1091.84 381.70 C 1093.79 376.27, 1094.89 370.32, 1095.05 364.54 C 1095.20 358.76, 1094.28 352.66, 1092.78 347.04 C 1091.29 341.42, 1089.17 335.52, 1086.08 330.81 C 1082.98 326.11, 1078.76 321.43, 1074.21 318.83 C 1069.65 316.23, 1063.29 314.47, 1058.75 315.23 C 1054.21 315.99, 1049.55 319.34, 1046.95 323.39 C 1044.35 327.44, 1043.32 334.01, 1043.18 339.53 C 1043.03 345.06, 1043.97 351.35, 1046.08 356.52 C 1048.19 361.70, 1051.78 366.57, 1055.82 370.58 C 1059.86 374.58, 1065.12 377.93, 1070.32 380.55 C 1075.51 383.17, 1081.27 385.24, 1086.98 386.29 C 1092.69 387.34, 1098.72 387.38, 1104.55 386.85 C 1110.39 386.33, 1116.30 384.83, 1121.98 383.12 C 1127.66 381.42, 1133.24 379.14, 1138.64 376.62 C 1144.03 374.11, 1149.06 370.74, 1154.35 368.02 C 1159.65 365.30, 1164.84 362.26, 1170.40 360.30 C 1175.95 358.34, 1181.82 357.17, 1187.68 356.25 C 1193.54 355.32, 1199.60 355.25, 1205.57 354.75 C 1211.53 354.26, 1217.53 353.91, 1223.49 353.28 C 1229.45 352.66, 1235.39 351.79, 1241.34 350.99 C 1247.28 350.20, 1253.21 349.28, 1259.16 348.48 C 1265.11 347.69, 1271.06 346.92, 1277.01 346.21 C 1282.97 345.50, 1288.93 344.83, 1294.90 344.22 C 1300.87 343.62, 1306.84 343.06, 1312.82 342.58 C 1318.80 342.10, 1324.79 341.69, 1330.78 341.34 C 1336.77 341.00, 1342.76 340.72, 1348.76 340.50 C 1354.75 340.28, 1360.75 340.12, 1366.75 340.02 C 1372.75 339.91, 1378.75 339.87, 1384.75 339.88 C 1390.75 339.89, 1396.75 339.96, 1402.74 340.08 C 1408.74 340.20, 1414.74 340.37, 1420.74 340.59 C 1426.73 340.81, 1432.73 341.09, 1438.72 341.41 C 1444.71 341.73, 1450.70 342.10, 1456.68 342.52 C 1462.67 342.94, 1468.65 343.40, 1474.63 343.90 C 1480.60 344.41, 1486.58 344.96, 1492.55 345.55 C 1498.52 346.15, 1504.49 346.78, 1510.45 347.45 C 1516.41 348.12, 1522.37 348.84, 1528.32 349.59 C 1534.27 350.34, 1540.22 351.12, 1546.16 351.95 C 1552.11 352.78, 1558.04 353.65, 1563.98 354.54 C 1569.91 355.44, 1575.83 356.38, 1581.76 357.32 C 1587.68 358.27, 1596.57 359.72, 1599.53 360.20"

const DRAW_TIME = 1300   // pen writes "hello"
const HOLD_TIME = 250    // pause when fully written
const VANISH_TIME = 800  // erase with beige trail
const HERO_AT = 0.9      // vanish progress at which the hero starts, while the last of the trail fades (no gap)
const TRAIL_LENGTH = 400

// "About me" cards: centre positions as % of the hero (layout from the owner's sketch)
// `contain` shows the whole image (used for the wide Instagram screenshot)
// `href` makes a card a link (opens in a new tab)
const CARDS = [
  { x: 7.5, y: 53, title: 'VLSI Engineering Student', img: collegeImg },
  { x: 27, y: 62, title: 'Content Creator', img: instaImg, contain: true, href: 'https://www.instagram.com/the_charan_way/' },
  { x: 68.5, y: 89, title: 'AI Enthusiast', img: aiImg, href: 'https://github.com/charan-lingam/' }, // between the right arm and the waist
  { x: 88.5, y: 50, title: 'Founder: TapeoutX', img: tapeoutxImg, href: 'https://tapeoutx.vercel.app/' },
  { x: 77, y: 17, title: 'Video Editor', img: videoEditorImg, href: 'https://instagram.com/tapeoutx' },
]

// "Let's connect" CTA at the top left; the thread underlines it on its way out. Centre as % of the hero.
// In the thread route it is pinned like a card, with index CTA.
const CTA_POS = { x: 11, y: 12 }

// Phones held upright get their own layout (CSS uses the same query): the cards sit in a swipe
// strip with no thread, and on the pages the text box is on top with the avatar below it.
// Every wider screen, PCs included, keeps the layout above unchanged.
const PHONE = '(orientation: portrait) and (max-width: 820px)'
const PHONE_CARD_STEP = 160 // ms between the cards popping in, on phones
const CTA = CARDS.length
const CONTACTS = [
  { label: 'WhatsApp', href: 'https://wa.me/917842281810', icon: 'whatsapp' },
  { label: 'Instagram', href: 'https://www.instagram.com/the_charan_way/', icon: 'instagram' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/lingam-charan-617187284', icon: 'linkedin' },
]

// Video Editor page background: a dark video-editing app holding the owner's own pieces (from
// D:\content: TapeoutX mascot poses, zone boxes, VLSI icons) in its media panel and on its timeline.
// The playhead plays the timeline on a loop; the player shows the main-track clip under it, with
// the overlay-track clip (if any) on top as a picture-in-picture. All times are in seconds.
const pieceFiles = import.meta.glob('../aboutme/editor/row*/*.webp', { eager: true, import: 'default' })
const PIECES = Object.fromEntries(
  Object.entries(pieceFiles).map(([path, src]) => [path.split('/').pop().replace(/^\d+_/, '').replace('.webp', ''), src]),
)
PIECES.avatar_pointing_out = pointingImg
const ED_VIEW = 42 // seconds the timeline shows across its width
const ED_LENGTH = 40 // length of the edit: the playhead loops over it
// main track: mascot poses back to back (the pointing one first, so it's what pops in)
const ED_MAIN = (() => {
  let t = 0
  return [
    ['avatar_pointing_out', 3], ['avatar_iam_there', 2.5], ['avatar_confused', 2], ['avatar_thinking', 3],
    ['scattered_VLSI_community_avatar', 3], ['avatar_comparing_left', 2], ['avatar_comparing_right', 2],
    ['avatar_comparing', 2.5], ['student_support_avatar', 3], ['avatar_unity', 2.5], ['avatar_wait_pointing', 2],
    ['avatar_X_crossed_hands', 2], ['avatar_thumpsup', 2], ['avatar_double_thumpsup', 2.5],
    ['welcoming_open_hands_avatar', 3], ['avatar_folded_hands', 3],
  ].map(([name, dur]) => {
    const clip = { name, src: PIECES[name], start: t, dur }
    t += dur
    return clip
  })
})()
// overlay track: zone boxes and VLSI icons, shown over the mascot in the player
const ED_OVER = [
  ['zonebox_1_design', 4, 2.5], ['RTL_icon', 8, 2], ['architecture_icon', 11.5, 2], ['layout_icon', 15, 2],
  ['GDSII_file_icon', 18.5, 2.5], ['zonebox_2_fabrication', 22.5, 2.5], ['zonebox_3_atmp', 26, 2],
  ['zonebox_4_systems', 29, 2], ['zonebox_5_eda', 32, 2.5], ['phone-with-chip_icon', 35.5, 2],
].map(([name, start, dur]) => ({ name, src: PIECES[name], start, dur }))
const ED_TEXT = [
  ['Title', 0, 3], ['Caption', 3.5, 6], ['Caption', 10.5, 7], ['Caption', 18.5, 9], ['Caption', 28.5, 7.5], ['Outro', 37, 3],
].map(([name, start, dur]) => ({ name, start, dur }))
const ED_LIBRARY = [
  'avatar_unity', 'zonebox_1_design', 'scattered_VLSI_community_avatar', 'GDSII_file_icon', 'avatar_thinking',
  'zonebox_5_eda', 'student_support_avatar', 'RTL_icon', 'welcoming_open_hands_avatar',
]
// a made-up voiceover waveform (fixed, so it's the same every visit)
const ED_WAVE = Array.from({ length: 240 }, (_, i) => {
  const h = Math.min(9.5, 1.5 + 8 * Math.abs(Math.sin(i * 0.37) * Math.sin(i * 0.071 + 1) + 0.3 * Math.sin(i * 1.9)))
  return `M${i + 0.5} ${(10 - h).toFixed(2)}V${(10 + h).toFixed(2)}`
}).join('')
const pad2 = (n) => String(n).padStart(2, '0')
// timecode as hh:mm:ss:ff at 30 frames a second
const timecode = (s) => {
  const whole = Math.floor(s)
  return `00:${pad2(Math.floor(whole / 60))}:${pad2(whole % 60)}:${pad2(Math.floor((s - whole) * 30))}`
}
const onTimeline = (c) => ({ left: `${(c.start / ED_VIEW) * 100}%`, width: `calc(${(c.dur / ED_VIEW) * 100}% - 2px)` })

// Video Editor page background: a scattered collage of vertical reel tiles: 25 of the owner's
// the_charan_way reels (cw_*, cut from a screenshot of the profile grid) and 15 still frames from
// the TapeoutX videos in D:\content\videos (reel_*), each shown once. Tiles sit in
// four jittered rows of ten, tilted a little, so they cover the whole hero; positions are fixed
// (seeded), so the collage looks the same every visit.
const reelFiles = import.meta.glob('../aboutme/reels/*.webp', { eager: true, import: 'default' })
const REELS = Object.keys(reelFiles).sort().map((path) => reelFiles[path])
const seeded = (n) => {
  const x = Math.sin(n * 12.9898) * 43758.5453
  return x - Math.floor(x)
}
const REEL_TILES = Array.from({ length: 40 }, (_, i) => {
  const row = Math.floor(i / 10)
  const col = i % 10
  return {
    src: REELS[(i * 7) % REELS.length], // stepping by 7 mixes the two sets across the wall
    left: col * 10.4 - 3 + (row % 2) * 5 + (seeded(i) - 0.5) * 4,
    top: row * 32 - 12 + (seeded(i + 50) - 0.5) * 8,
    rotate: (seeded(i + 100) - 0.5) * 14,
    z: Math.floor(seeded(i + 150) * 10),
    // on phones only the first 15 show, bigger, in three columns of five
    phone: i < 15 && {
      left: (i % 3) * 34 - 4 + (Math.floor(i / 3) % 2) * 6 + (seeded(i + 200) - 0.5) * 6,
      top: Math.floor(i / 3) * 20 - 6 + (seeded(i + 250) - 0.5) * 6,
    },
  }
})

// Pages of the description screen, switched with the arrows. Each page has a title and text, and
// what sits on the left: the avatar (media: null) or a picture that crossfades in over it
// (or, with reveal: 'after-word', pops in once the page's background word has typed itself in).
// A page can also change the background (theme).
const PAGES = [
  {
    title: 'Lingam Charan',
    text: "VLSI by degree, builder by nature. I love making things and debugging why they break: circuits, AI tools, businesses. A student community and an AI agency later, I've found the problem I like most: getting a product into people's hands, and figuring out why they keep it.",
    media: null,
  },
  {
    title: 'the_charan_way',
    text: "It started as a personal challenge: 120 days before I turned 20, showing up on camera every day. A week in, people kept asking for VLSI resources, so I followed the demand and turned it into a channel for VLSI students. The daily streak broke after a month; the channel didn't. At 1K followers I hosted an online meet for VLSI creators. It's at 3K+ now.",
    media: { src: instaImg, alt: 'Instagram profile: the_charan_way', framed: true },
  },
  {
    title: 'TapeoutX',
    text: "Co-founded to give VLSI students what's hardest to get: access to people in the industry. No fees, no paywall. We ran weekly sessions, two webinars with the founder of PrimeMOS Research and a live session with an engineer from Digantara. It's wound down now, but it was the first thing I built that people kept showing up for.",
    // the logo pops in after TAPEOUTX has typed itself in; no frame, its black blends into the black background
    media: { src: tapeoutxImg, alt: 'TapeoutX logo', reveal: 'after-word' },
    // background: black, LINGAM and CHARAN slide out sideways and this word types itself in
    theme: { name: 'tapeoutx', word: 'TAPEOUTX' },
  },
  {
    title: 'Video Editor',
    text: "Every reel on the_charan_way is made by me alone: research, script, plan, shoot and edit, cut in CapCut and Instagram's Edits. For TapeoutX I hand-edited the first mascot video. Give me an idea and I'll take it all the way to posted, without waiting on anyone.",
    // no picture on the left: the collage fills the whole background (this only hides the avatar)
    media: { inTheme: true },
    // background: dark, a scattered collage of reel tiles
    theme: { name: 'reels', collage: true },
  },
  {
    title: 'AI Enthusiast',
    text: "I don't just use AI tools; I build systems with them. I direct the AI and debug what it builds. My reel pipeline turns one voiceover into a ready-to-edit CapCut project, with mascot poses, icons and word-synced captions, saving 2\u20133 hours per reel. I also run my own AI operating system that researches leads and drafts outreach. This website was built the same way.",
    // the mascot plays inside the editor's player (in the background), so here this only hides the avatar
    media: { inTheme: true },
    // background: a dark video-editing app, its timeline playing on a loop (CapCut editing was automated with AI)
    theme: { name: 'editor', editor: true },
  },
]
const THEME_SLIDE_TIME = 800 // LINGAM and CHARAN slide out sideways (and back in)
const TYPE_START = 600 // ms after a theme comes on: the background word starts typing
const TYPE_STEP = 110 // ms per letter
// a picture with reveal: 'after-word' pops in just after its page's word has finished typing
// (or, with no word, just after the background has faded in)
const THEME_FADE = 800
// AI Enthusiast page: once the background has faded in, the empty timeline builds itself, every clip
// flying in from the media panel one after another; then the player pops in and playback starts
const ED_BUILD_STEP = 80 // ms between clips
const ED_FLIGHT = 550 // ms each clip takes to fly into place
const ED_BUILD_CLIPS = ED_MAIN.length + ED_OVER.length + ED_TEXT.length + 1 // + the voiceover
const ED_BUILD_END = THEME_FADE + (ED_BUILD_CLIPS - 1) * ED_BUILD_STEP + ED_FLIGHT
const popDelay = (pg) =>
  pg.theme?.editor
    ? ED_BUILD_END
    : pg.theme?.word
      ? TYPE_START + pg.theme.word.length * TYPE_STEP + 150
      : THEME_FADE + 100

// Cursive "meet" (one pen stroke, plus the t's cross), written like "hello" but not edge to edge
const MEET_PATH = `M 4 150 C 14 140, 24 112, 30 92 C 32 86, 36 88, 35 96 C 34 115, 32 135, 30 150
C 36 120, 48 92, 62 90 C 74 88, 78 100, 76 115 C 75 128, 73 140, 72 150
C 78 120, 90 92, 104 90 C 116 88, 120 100, 118 115 C 117 128, 116 140, 118 146
C 122 154, 134 152, 146 146
C 156 140, 166 128, 172 116 C 178 104, 172 92, 162 92 C 150 92, 144 108, 146 124 C 148 142, 160 152, 176 150 C 186 149, 194 142, 200 136
C 210 128, 222 124, 228 116 C 234 104, 228 92, 218 92 C 206 92, 200 108, 202 124 C 204 142, 216 152, 232 150 C 242 149, 250 142, 256 136
C 264 120, 272 80, 278 42 C 276 70, 270 110, 270 132 C 270 148, 280 154, 292 150 C 302 146, 310 138, 316 130
M 256 78 C 272 76, 290 74, 306 74`

// Hero sequence (ms after the hero appears): "meet" writes itself first -> the avatar pops in ->
// LINGAM and CHARAN appear before the avatar animation finishes -> then the thread and cards
const MEET_START = 0
const MEET_TIME = 1050
const AVATAR_START = MEET_START + MEET_TIME
const AVATAR_TIME = 720 // avatar rise-pop animation
const NAME_START = AVATAR_START + 240 // while the avatar is still rising
const NAME_TIME = 720 // name-in animation
const THREAD_START = Math.max(AVATAR_START + AVATAR_TIME, NAME_START + NAME_TIME)
const THREAD_TIME = 2700 // the whole thread draws in this time (eased)
const THREAD_SMOOTHING = 30 // px: how strongly the route is smoothed
const THREAD_STEP = 3 // px between points of the final curve

// Key bends of the thread's route (from the owner's sketch). Each point is pinned to a
// card (card: index, fx/fy: fraction of that card's box) or to the photo (photo: true),
// so the route keeps its shape at any screen size.
// `split` marks where the thread comes out from behind the left arm: before it the
// thread is drawn behind the photo, after it in front.
const THREAD = [
  { card: 0, left: 0, fy: 0.7 }, // enters at the screen's left edge
  { card: 0, fx: 0.5, fy: 0.68 }, // runs behind card 1 and out its right side
  { card: 1, fx: 0.3, fy: 0.85 }, // into card 2
  { photo: true, fx: 0.2, fy: 0.545 },
  { photo: true, fx: 0.3, fy: 0.565 },
  { photo: true, fx: 0.335, fy: 0.63 }, // behind the left arm
  { photo: true, fx: 0.359, fy: 0.712, split: true }, // out in front of the waist
  { photo: true, fx: 0.46, fy: 0.78 },
  { photo: true, fx: 0.57, fy: 0.76 },
  { photo: true, fx: 0.68, fy: 0.69 }, // over the right arm
  { card: 2, fx: 0.5, fy: 0.85 }, // through card 3
  { card: 2, fx: 0.95, fy: 0.35 },
  { card: 3, fx: 0.22, fy: 0.85 }, // up through card 4
  { card: 3, fx: 0.12, fy: 0.15 },
  { card: 4, fx: 0.9, fy: 1.42 }, // across to card 5
  { card: 4, fx: 0.4, fy: 1.2 },
  { card: 4, fx: 0.2, fy: 0.5 }, // up through card 5
  { card: 4, fx: -0.2, fy: 0.2 }, // out of card 5's left side
  // waves across the top, over the head, towards "Let's connect"
  { photo: true, fx: 0.62, fy: -0.2 },
  { photo: true, fx: 0.5, fy: -0.08 },
  { photo: true, fx: 0.38, fy: -0.2 },
  { photo: true, fx: 0.26, fy: -0.08 },
  { card: CTA, fx: 1.35, fy: 1.08 },
  { card: CTA, fx: 0.5, fy: 1.1 }, // runs under "Let's connect", like an underline
  { card: CTA, fx: -0.12, fy: 0.95 },
  { card: CTA, fx: -0.2, top: -20 }, // curls up and leaves through the screen's top edge
]

// Element box relative to the hero, ignoring animation transforms
function boxOf(el, centered) {
  const w = el.offsetWidth
  const h = el.offsetHeight
  return {
    left: el.offsetLeft - (centered ? w / 2 : 0),
    top: el.offsetTop - (centered ? h / 2 : 0),
    width: w,
    height: h,
  }
}

function resolvePoint(p, cardBoxes, photoBox) {
  const box = p.photo ? photoBox : cardBoxes[p.card]
  return {
    x: p.left ?? box.left + p.fx * box.width,
    y: p.top ?? box.top + p.fy * box.height,
  }
}

// Turn the key bends into one smooth curve:
// 1. a Catmull-Rom curve through the bends, sampled densely
// 2. resampled evenly along its length
// 3. Gaussian-smoothed (ends stay pinned) so no wobbles or sharp corners remain
// Returns the part behind the photo, the part in front, and lengths for timing.
function buildThread(points, splitWaypoint) {
  const dense = []
  const waypointAt = []
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[Math.max(0, i - 1)]
    const p1 = points[i]
    const p2 = points[i + 1]
    const p3 = points[Math.min(points.length - 1, i + 2)]
    waypointAt[i] = dense.length
    for (let s = 0; s < 24; s++) {
      const t = s / 24
      const t2 = t * t
      const t3 = t2 * t
      dense.push({
        x: 0.5 * (2 * p1.x + (-p0.x + p2.x) * t + (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 + (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3),
        y: 0.5 * (2 * p1.y + (-p0.y + p2.y) * t + (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 + (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t3),
      })
    }
  }
  waypointAt[points.length - 1] = dense.length
  dense.push(points.at(-1))

  // even resampling
  const cum = [0]
  for (let i = 1; i < dense.length; i++) cum.push(cum[i - 1] + Math.hypot(dense[i].x - dense[i - 1].x, dense[i].y - dense[i - 1].y))
  const even = []
  for (let s = 0, j = 0; s <= cum.at(-1); s += THREAD_STEP) {
    while (cum[j + 1] < s) j++
    const f = (s - cum[j]) / (cum[j + 1] - cum[j] || 1)
    even.push({ x: dense[j].x + f * (dense[j + 1].x - dense[j].x), y: dense[j].y + f * (dense[j + 1].y - dense[j].y) })
  }
  even.push(points.at(-1))
  const evenIndexOf = (waypoint) => Math.min(even.length - 1, Math.round(cum[waypointAt[waypoint]] / THREAD_STEP))

  // Gaussian smoothing; the window shrinks near the ends so they stay pinned
  const sigma = THREAD_SMOOTHING / THREAD_STEP
  const radius = Math.ceil(sigma * 3)
  const smooth = even.map((_, i) => {
    const r = Math.min(radius, i, even.length - 1 - i)
    let w = 0
    let x = 0
    let y = 0
    for (let k = -r; k <= r; k++) {
      const g = Math.exp(-(k * k) / (2 * sigma * sigma))
      w += g
      x += g * even[i + k].x
      y += g * even[i + k].y
    }
    return { x: x / w, y: y / w }
  })

  const lengths = [0]
  for (let i = 1; i < smooth.length; i++) lengths.push(lengths[i - 1] + Math.hypot(smooth[i].x - smooth[i - 1].x, smooth[i].y - smooth[i - 1].y))
  const toPath = (from, to) =>
    smooth.slice(from, to + 1).map((p, i) => `${i ? 'L' : 'M'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ')

  const split = evenIndexOf(splitWaypoint)
  return {
    back: toPath(0, split),
    front: toPath(split, smooth.length - 1),
    splitLength: lengths[split],
    total: lengths.at(-1),
    lengthAtWaypoint: (waypoint) => lengths[evenIndexOf(waypoint)],
  }
}

const easeInOutSine = (t) => -(Math.cos(Math.PI * t) - 1) / 2
const inverseEaseInOutSine = (p) => Math.acos(1 - 2 * p) / Math.PI
const clamp01 = (x) => Math.min(1, Math.max(0, x))

// Scroll effect (follows the scrollbar while the hero is pinned). Fractions of the scroll distance:
// rewind: the thread rewinds and the cards, "Let's connect" and "meet" vanish with it
// move: LINGAM and CHARAN grow into the background, and the avatar slides left and grows a little
// beam: a glowing beam ignites upward along the description screen's centre line
// open: the beam splits into two glowing edges that slide apart, opening the screen between them
const PHASES = { rewind: [0, 0.32], move: [0.32, 0.71], beam: [0.71, 0.84], open: [0.84, 1] }
const phase = (p, [from, to]) => easeInOutSine(clamp01((p - from) / (to - from)))
const CARD_OUT = 0.05 // share of the thread over which a card shrinks away as the rewind reaches it
const AVATAR_GROW = 1.15 // the avatar grows to this size (from its bottom edge) as the names grow
const AVATAR_END_X = 0.3 // avatar centre after scrolling, as a fraction of the screen width
const NAME_MARGIN = 0.02 // gap from the screen edges, as a fraction of the screen height
const NAME_SPACE = 0.08 // space left right of LINGAM and left of CHARAN, as a fraction of the screen width

// Where LINGAM and CHARAN end up: LINGAM's letters fill the top-left half of the screen,
// CHARAN's the bottom-right half, both the same size. Sizes use the letters' ink (from canvas
// text metrics), not the text box, so the visible letters land exactly on the edges.
// A word's ink box (from canvas text metrics) relative to its text box
function inkOf(el) {
  const ctx = document.createElement('canvas').getContext('2d')
  const cs = getComputedStyle(el)
  ctx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`
  ctx.letterSpacing = cs.letterSpacing
  const m = ctx.measureText(el.textContent)
  const w = el.offsetWidth
  const h = el.offsetHeight
  const baseline = (h - (m.fontBoundingBoxAscent + m.fontBoundingBoxDescent)) / 2 + m.fontBoundingBoxAscent
  const left = -m.actualBoundingBoxLeft
  const right = m.actualBoundingBoxRight
  const top = baseline - m.actualBoundingBoxAscent
  const bottom = baseline + m.actualBoundingBoxDescent
  // cx, cy: the word's centre at rest for the names, (offsetLeft, offsetTop) because of their translate: -50% -50%
  // ox, oy: the ink's centre relative to the text box's centre; w, h: the ink's size; bw, bh: the text box's size
  return { cx: el.offsetLeft, cy: el.offsetTop, ox: (left + right) / 2 - w / 2, oy: (top + bottom) / 2 - h / 2, w: right - left, h: bottom - top, bw: w, bh: h }
}

// Fit a page's background word on one line across the screen, its letters centred
function fitThemeWord(el, width, height) {
  el.style.fontSize = '100px'
  const ink = inkOf(el)
  const scale = (width - 2 * height * NAME_MARGIN) / ink.w
  Object.assign(el.style, {
    fontSize: `${100 * scale}px`,
    left: `${width / 2 - scale * (ink.bw / 2 + ink.ox)}px`,
    top: `${height / 2 - scale * (ink.bh / 2 + ink.oy)}px`,
  })
}

function nameTargets(firstEl, lastEl, photoEl, width, height, avatarEndX = AVATAR_END_X, avatarGrow = AVATAR_GROW, avatarDy = 0) {
  const a = inkOf(firstEl)
  const b = inkOf(lastEl)
  const margin = height * NAME_MARGIN
  const inkHeight = (height - 3 * margin) / 2
  const room = width - 2 * margin - width * NAME_SPACE
  const scale = Math.min(inkHeight / Math.max(a.h, b.h), room / Math.max(a.w, b.w))
  const move = (n, x, y) => ({ dx: x - n.cx - scale * n.ox, dy: y - n.cy - scale * n.oy })
  return {
    scale,
    first: move(a, margin + (scale * a.w) / 2, margin + (scale * a.h) / 2),
    last: move(b, width - margin - (scale * b.w) / 2, height - margin - (scale * b.h) / 2),
    avatarDx: width * avatarEndX - (photoEl.offsetLeft + photoEl.offsetWidth / 2),
    avatarGrow,
    avatarDy,
  }
}

// The Video Editor page's background: a dark video-editing app (top bar; media, player and details
// panels; a timeline below). The playhead, the timecode and the player's pictures are driven from
// the Hero (els holds those elements); everything else is still.
const ED_TOOLS = [
  'M5 8h9a5 5 0 0 1 0 10H8M5 8l4-4M5 8l4 4', // undo
  'M19 8h-9a5 5 0 0 0 0 10h6M19 8l-4-4M19 8l-4 4', // redo
  'M9 4v16M15 4v16M4 12h3M17 12h3', // split
  'M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13', // delete
]

function EditorUI({ els }) {
  const keep = (name) => (el) => (els.current[name] = el)
  return (
    <div className="ed" ref={keep('root')}>
      <div className="ed-bar">
        <span className="ed-menu">Menu</span>
        <span>the_charan_way</span>
        <span className="ed-export">Export</span>
      </div>

      <div className="ed-panel ed-media">
        <div className="ed-tabs">
          {['Media', 'Audio', 'Text', 'Stickers', 'Effects'].map((t, i) => (
            <span key={t} className={i === 0 ? 'is-active' : ''}>{t}</span>
          ))}
        </div>
        <span className="ed-import">+ Import</span>
        <div className="ed-library">
          {ED_LIBRARY.map((name) => (
            <span key={name} className="ed-thumb">
              <img src={PIECES[name]} alt="" />
              <em>00:03</em>
            </span>
          ))}
        </div>
      </div>

      <div className="ed-panel ed-player">
        <div className="ed-head">Player</div>
        <div className="ed-stage">
          <div className="ed-canvas">
            <img ref={keep('main')} src={ED_MAIN[0].src} alt="" />
            <span ref={keep('overBox')} className="ed-pip">
              <img ref={keep('over')} src={ED_OVER[0].src} alt="" />
            </span>
          </div>
        </div>
        <div className="ed-controls">
          <span>
            <b ref={keep('time')}>{timecode(0)}</b> / {timecode(ED_LENGTH)}
          </span>
          <svg className="ed-play" viewBox="0 0 10 12">
            <polygon points="0,0 10,6 0,12" />
          </svg>
          <span>Ratio 1:1</span>
        </div>
      </div>

      <div className="ed-panel ed-details">
        <div className="ed-tabs">
          {['Video', 'Animation', 'Speed', 'Adjust'].map((t, i) => (
            <span key={t} className={i === 0 ? 'is-active' : ''}>{t}</span>
          ))}
        </div>
      </div>

      <div className="ed-panel ed-timeline">
        <div className="ed-tools">
          {ED_TOOLS.map((d) => (
            <svg key={d} viewBox="0 0 24 24">
              <path d={d} />
            </svg>
          ))}
          <span ref={keep('ai')} className="ed-ai" />
          <span className="ed-zoom">
            <i />
          </span>
        </div>
        <div className="ed-tl">
          <span />
          <div className="ed-ruler">
            {Array.from({ length: Math.floor(ED_VIEW / 5) + 1 }, (_, i) => (
              <span key={i} style={{ left: `${((i * 5) / ED_VIEW) * 100}%` }}>
                00:{pad2(i * 5)}
              </span>
            ))}
          </div>

          <span className="ed-gutter">T</span>
          <div className="ed-lane">
            {ED_TEXT.map((c, i) => (
              <span key={i} className="ed-clip ed-clip-text" style={onTimeline(c)}>
                T&nbsp;&nbsp;{c.name}
              </span>
            ))}
          </div>

          <span className="ed-gutter">
            <svg viewBox="0 0 24 24">
              <path d="M4 8h11v11H4zM9 4h11v11" />
            </svg>
          </span>
          <div className="ed-lane">
            {ED_OVER.map((c) => (
              <span key={c.name} className="ed-clip ed-clip-over" style={{ ...onTimeline(c), backgroundImage: `url(${c.src})` }}>
                <em>{c.name}.png</em>
              </span>
            ))}
          </div>

          <span className="ed-gutter ed-cover" style={{ backgroundImage: `url(${ED_MAIN[0].src})` }}>
            <em>Cover</em>
          </span>
          <div className="ed-lane">
            {ED_MAIN.map((c) => (
              <span key={c.name} className="ed-clip ed-clip-main" style={{ ...onTimeline(c), backgroundImage: `url(${c.src})` }}>
                <em>{c.name}.png</em>
              </span>
            ))}
          </div>

          <span className="ed-gutter">&#9835;</span>
          <div className="ed-lane">
            <span className="ed-clip ed-clip-audio" style={onTimeline({ start: 0, dur: ED_LENGTH })}>
              <em>voiceover.mp3</em>
              <svg viewBox="0 0 240 20" preserveAspectRatio="none">
                <path d={ED_WAVE} />
              </svg>
            </span>
          </div>

          <div className="ed-head-track">
            <span ref={keep('playhead')} className="ed-playhead" />
          </div>
        </div>
      </div>
    </div>
  )
}

function Hero() {
  const heroRef = useRef(null)
  const photoRef = useRef(null)
  const cardRefs = useRef([])
  const backRef = useRef(null)
  const frontRef = useRef(null)
  const layoutRef = useRef(null)
  const cardTimesRef = useRef(null)
  const trackRef = useRef(null)
  const meetRef = useRef(null)
  const firstRef = useRef(null)
  const lastRef = useRef(null)
  const cardFractionsRef = useRef(null) // where each card (and the CTA) sits along the thread, 0..1
  const namesRef = useRef(null) // where the names and the avatar move to on scroll
  const introRef = useRef(0) // thread drawing progress of the intro, 0..1
  const screenRef = useRef(null)
  // eased progress of each scroll phase: a rewind, b move, c beam, d open
  const scrollRef = useRef({ a: 0, b: 0, c: 0, d: 0 })
  const [layout, setLayout] = useState(null)
  const [page, setPage] = useState(0)
  const pageRef = useRef(0)
  pageRef.current = page
  const themeWordRefs = useRef({})
  const themeRefs = useRef({})
  const slideRef = useRef({ value: 0, target: 0, frame: 0 }) // names sliding out for a page theme, 0..1
  const [under, setUnder] = useState(null) // the page the new one is rolling down over, while it rolls
  // Tutorial, on every visit: step 1 (after the intro) teaches S / scroll, step 2 (once the screen
  // opens) teaches A / D and the arrows; 3 = finished. The current step's keys press themselves.
  const [tutStep, setTutStep] = useState(1)
  const tutStepRef = useRef(1)
  tutStepRef.current = tutStep
  const [touch] = useState(() => matchMedia('(hover: none) and (pointer: coarse)').matches)
  const tutAdvance = (to) => {
    if (tutStepRef.current >= to) return
    tutStepRef.current = to
    setTutStep(to)
  }
  const keyScrollRef = useRef(0) // the W/S scroll animation's frame
  // Video Editor page: its elements, and the playback loop (runs only while that page is showing)
  const edEls = useRef({})
  const edRef = useRef({ on: false, frame: 0, timer: 0, start: 0, main: null, over: null })

  const goTo = (next) => {
    if (next < 0 || next >= PAGES.length || next === page) return
    setUnder(page)
    setPage(next)
    if (tutStepRef.current === 2) tutAdvance(3)
  }
  const media = PAGES[page].media

  // Keyboard: A / D and the left / right arrow keys work like the page arrows, while those are
  // showing (screen fully open). S plays the scroll effect forward to the end, W plays it back to
  // the start (the up / down arrow keys keep scrolling the page as usual). 1-5 open the cards
  // (Space for "Let's connect" lives in ConnectCta). A held key doesn't race through the pages;
  // typing in a field is left alone.
  useEffect(() => {
    const onKey = (e) => {
      if (e.repeat || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return
      if (e.target.closest?.('input, textarea, select, [contenteditable="true"]')) return
      const hero = heroRef.current
      if (!hero) return
      const turn = { ArrowLeft: -1, KeyA: -1, ArrowRight: 1, KeyD: 1 }[e.code]
      if (turn) {
        if (!hero.classList.contains('hero-arrows-on')) return
        e.preventDefault()
        goTo(page + turn)
        return
      }
      const play = { KeyW: -1, KeyS: 1 }[e.code]
      if (play) {
        e.preventDefault()
        scrollEffect(play)
        return
      }
      // 1-5 open cards 1-5, while the cards are on screen (intro drawn, not rewound away)
      const n = /^(?:Digit|Numpad)([1-9])$/.exec(e.code)?.[1]
      const card = n && cardRefs.current[n - 1]
      if (card && n <= CARDS.length && cardIsShown(hero, card)) {
        e.preventDefault()
        card.click()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  // Scroll to the start (-1) or the end (1) of the scroll effect, eased; a wheel or touch takes over
  const scrollEffect = (dir) => {
    const track = trackRef.current
    const top = track.getBoundingClientRect().top + window.scrollY
    const to = dir > 0 ? top + track.offsetHeight - window.innerHeight : top
    const from = window.scrollY
    cancelAnimationFrame(keyScrollRef.current)
    if (Math.abs(to - from) < 1) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      window.scrollTo(0, to)
      return
    }
    const time = 1800 * (Math.abs(to - from) / (track.offsetHeight - window.innerHeight))
    const start = performance.now()
    const stop = () => cancelAnimationFrame(keyScrollRef.current)
    window.addEventListener('wheel', stop, { once: true, passive: true })
    window.addEventListener('touchstart', stop, { once: true, passive: true })
    const step = (now) => {
      const t = clamp01((now - start) / time)
      window.scrollTo(0, from + (to - from) * easeInOutSine(t))
      if (t < 1) keyScrollRef.current = requestAnimationFrame(step)
    }
    keyScrollRef.current = requestAnimationFrame(step)
  }
  useEffect(() => () => cancelAnimationFrame(keyScrollRef.current), [])

  // Apply the intro thread drawing and the scroll effect together (reads refs only)
  const paint = () => {
    const { a, b, c, d } = scrollRef.current
    const current = layoutRef.current
    const back = backRef.current
    const front = frontRef.current
    if (back && front && current) {
      const { splitLength, total } = current.thread
      const frontLength = total - splitLength
      // the rewind pulls the thread back from its end towards the left edge
      const drawn = total * Math.min(easeInOutSine(introRef.current), 1 - a)
      back.style.strokeDashoffset = `${splitLength - Math.min(drawn, splitLength)}`
      front.style.strokeDashoffset = `${frontLength - Math.min(Math.max(drawn - splitLength, 0), frontLength)}`
    }

    // cards and the CTA shrink away as the rewinding thread passes back through them
    cardFractionsRef.current?.forEach((f, i) => {
      const el = cardRefs.current[i]
      const out = a > 0 ? clamp01(1 - (1 - a - f) / CARD_OUT) : 0
      el.style.transform = out ? `scale(${1 - 0.3 * out})` : ''
      el.style.filter = out ? `opacity(${1 - out})` : ''
      el.style.visibility = out === 1 ? 'hidden' : ''
      el.style.pointerEvents = out ? 'none' : ''
    })

    // "meet" un-writes itself, end first
    const meet = meetRef.current
    meet.style.strokeDasharray = a > 0 ? `${1 - a} 1` : ''
    meet.style.visibility = a === 1 ? 'hidden' : ''

    // LINGAM and CHARAN grow into the background; the avatar slides left in front of both and grows a little
    const names = namesRef.current
    heroRef.current.classList.toggle('hero-moved', b > 0)
    // a page theme slides LINGAM off to the left and CHARAN off to the right
    const slide = easeInOutSine(slideRef.current.value) * (layoutRef.current?.width ?? 0)
    if (names) {
      for (const [el, t, dir] of [[firstRef.current, names.first, -1], [lastRef.current, names.last, 1]]) {
        el.style.translate = b > 0 ? `calc(-50% + ${t.dx * b + dir * slide}px) calc(-50% + ${t.dy * b}px)` : ''
        el.style.scale = b > 0 ? `${1 + (names.scale - 1) * b}` : ''
      }
      photoRef.current.style.translate = b > 0 ? `${names.avatarDx * b}px ${names.avatarDy * b}px` : ''
    }
    photoRef.current.style.scale = b > 0 ? `${1 + ((names?.avatarGrow ?? AVATAR_GROW) - 1) * b}` : ''

    // description screen: the beam ignites, then splits open sideways
    const screen = screenRef.current
    screen.style.setProperty('--beam', c)
    screen.style.setProperty('--open', d)
    screen.style.visibility = c > 0 ? 'visible' : ''

    // the page arrows pop in (on their own) once the screen has fully opened
    heroRef.current.classList.toggle('hero-arrows-on', d > 0.98)

    // the keys and tutorial step 1 show once the intro has drawn; step 1 is done as soon as the
    // scroll effect begins
    heroRef.current.classList.toggle('hero-intro-done', introRef.current >= 1)
    if (a > 0 && tutStepRef.current === 1) tutAdvance(2)

    // a page theme (background change) is on only at the end of the scroll
    const theme = d > 0.98 ? PAGES[pageRef.current].theme : null
    if (theme) heroRef.current.dataset.theme = theme.name
    else delete heroRef.current.dataset.theme
    for (const [name, el] of Object.entries(themeRefs.current)) el?.classList.toggle('is-on', theme?.name === name)
    slideTo(theme ? 1 : 0)
    edPlay(!!theme?.editor)
  }

  // Show the editor at time t: playhead, timecode, and in the player the main clip under the
  // playhead with the overlay clip (if any) on top
  const edShow = (t) => {
    const els = edEls.current
    const ed = edRef.current
    if (!els.playhead) return
    els.playhead.style.left = `${(t / ED_VIEW) * 100}%`
    els.time.textContent = timecode(t)
    const main = ED_MAIN.find((c) => t < c.start + c.dur) ?? ED_MAIN[0]
    if (main !== ed.main) {
      ed.main = main
      els.main.src = main.src
    }
    const over = ED_OVER.find((c) => t >= c.start && t < c.start + c.dur) ?? null
    if (over !== ed.over) {
      ed.over = over
      if (over) els.over.src = over.src
      els.overBox.classList.toggle('is-on', !!over)
    }
  }

  // The AI status chip in the timeline toolbar: building (auto-editing) or done
  const edStatus = (building) => {
    const chip = edEls.current.ai
    chip.textContent = building ? '\u2726 AI auto-editing\u2026' : '\u2713 Edit ready'
    chip.classList.toggle('is-building', building)
  }

  // Build the timeline: every clip starts at the media panel (small, unseen) and flies into its slot,
  // main track first, then overlays, captions and the voiceover
  const edBuild = () => {
    const root = edEls.current.root
    const clips = ['main', 'over', 'text', 'audio'].flatMap((k) => [...root.querySelectorAll(`.ed-clip-${k}`)])
    // clips fly in from the media panel (hidden on phones: from the player there)
    let media = root.querySelector('.ed-media').getBoundingClientRect()
    if (!media.width) media = root.querySelector('.ed-player').getBoundingClientRect()
    for (const el of clips) {
      el.style.transition = 'none'
      el.style.translate = ''
      el.style.scale = ''
      el.style.opacity = ''
    }
    const starts = clips.map((el) => {
      const r = el.getBoundingClientRect()
      return `${media.left + media.width / 2 - (r.left + r.width / 2)}px ${media.top + media.height / 2 - (r.top + r.height / 2)}px`
    })
    clips.forEach((el, k) => {
      el.style.translate = starts[k]
      el.style.scale = '0.3'
      el.style.opacity = '0'
    })
    root.getBoundingClientRect() // apply the start positions before flying
    clips.forEach((el, k) => {
      const delay = THEME_FADE + k * ED_BUILD_STEP
      const ease = 'cubic-bezier(0.2, 0.8, 0.2, 1)'
      el.style.transition = `translate ${ED_FLIGHT}ms ${ease} ${delay}ms, scale ${ED_FLIGHT}ms ${ease} ${delay}ms, opacity 200ms ease ${delay}ms`
      el.style.translate = ''
      el.style.scale = ''
      el.style.opacity = ''
    })
  }

  // Start the editor: build the timeline, then play it from the start (once the player has popped
  // in); or stop it. Leaving mid-build drops the clips straight into place.
  const edPlay = (on) => {
    const ed = edRef.current
    if (ed.on === on) return
    ed.on = on
    cancelAnimationFrame(ed.frame)
    clearTimeout(ed.timer)
    if (!edEls.current.root) return
    if (!on) {
      for (const el of edEls.current.root.querySelectorAll('.ed-clip')) el.style.transition = 'none'
      return
    }
    edShow(0)
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      edStatus(false)
      return // no build, and the playhead stays at the start
    }
    edStatus(true)
    edBuild()
    ed.timer = setTimeout(() => edStatus(false), ED_BUILD_END)
    ed.start = performance.now() + ED_BUILD_END
    const step = (now) => {
      edShow((Math.max(0, now - ed.start) / 1000) % ED_LENGTH)
      ed.frame = requestAnimationFrame(step)
    }
    ed.frame = requestAnimationFrame(step)
  }
  useEffect(
    () => () => {
      cancelAnimationFrame(edRef.current.frame)
      clearTimeout(edRef.current.timer)
    },
    [],
  )

  // Tween the names' sideways slide (time-based, not tied to the scroll)
  const slideTo = (target) => {
    const sl = slideRef.current
    if (sl.target === target) return
    sl.target = target
    cancelAnimationFrame(sl.frame)
    const from = sl.value
    const start = performance.now()
    const step = (now) => {
      const t = clamp01((now - start) / THEME_SLIDE_TIME)
      sl.value = from + (target - from) * t
      paint()
      if (t < 1) sl.frame = requestAnimationFrame(step)
    }
    sl.frame = requestAnimationFrame(step)
  }

  // switching pages can switch the background theme
  useEffect(() => {
    paint()
  }, [page])

  // Measure cards and photo so the thread follows the same route at any screen size
  useLayoutEffect(() => {
    let alive = true
    const measure = () => {
      if (!alive) return
      const photoBox = boxOf(photoRef.current, false)
      if (!photoBox.height) return // photo not laid out yet
      const cardBoxes = cardRefs.current.map((el) => boxOf(el, true))
      const points = THREAD.map((p) => resolvePoint(p, cardBoxes, photoBox))
      const thread = buildThread(points, THREAD.findIndex((p) => p.split))
      // phones: no thread; the cards pop in one after another, then "Let's connect", and the
      // rewind shrinks them away in reverse order
      const phone = matchMedia(PHONE).matches

      // Card timings are fixed from the first measurement so resizing never replays them:
      // each card pops as the thread first reaches it
      if (!cardTimesRef.current) {
        // cards and the CTA (index CTA) each pop as the thread reaches them
        cardTimesRef.current = [...CARDS, CTA_POS].map((_, i) => {
          if (phone) return THREAD_START + i * PHONE_CARD_STEP
          const first = THREAD.findIndex((p) => p.card === i && p.left === undefined)
          const progress = thread.lengthAtWaypoint(first) / thread.total
          return THREAD_START + THREAD_TIME * inverseEaseInOutSine(progress) - 80
        })
      }

      cardFractionsRef.current = [...CARDS, CTA_POS].map((_, i) => {
        if (phone) return (i + 1) / (CARDS.length + 2)
        const first = THREAD.findIndex((p) => p.card === i && p.left === undefined)
        return thread.lengthAtWaypoint(first) / thread.total
      })

      const hero = heroRef.current
      // tutorial step 1 spotlights: each card's number keycap (centred 3px in from the card's
      // top-left corner, see .card-key), "Let's connect" and its Space key
      const cta = cardBoxes[CTA]
      const space = cardRefs.current[CTA].querySelector('.cta-key')
      const spots = {
        keys: [
          ...cardBoxes.slice(0, CARDS.length).map((b) => ({ x: b.left + 3, y: b.top + 3, r: 56 })),
          { x: cta.left + space.offsetLeft + space.offsetWidth / 2, y: cta.top + space.offsetTop + space.offsetHeight / 2, r: 80 },
        ],
        cta,
      }
      const next = { width: hero.offsetWidth, height: hero.offsetHeight, thread, spots }
      // on phones the avatar stays centred and keeps its size, and moves down if needed so its head
      // sits just under the text box
      const screenEl = screenRef.current
      const photoEl = photoRef.current
      namesRef.current = phone
        ? nameTargets(firstRef.current, lastRef.current, photoEl, next.width, next.height, 0.5, 1,
            Math.max(0, screenEl.offsetTop + screenEl.offsetHeight + next.height * 0.01 - photoEl.offsetTop))
        : nameTargets(firstRef.current, lastRef.current, photoEl, next.width, next.height)
      for (const el of Object.values(themeWordRefs.current)) fitThemeWord(el, next.width, next.height)
      layoutRef.current = next
      setLayout(next)
      paint()
    }
    measure()
    document.fonts.ready.then(measure) // the names' size depends on the Anton font
    const observer = new ResizeObserver(measure)
    observer.observe(heroRef.current)
    observer.observe(photoRef.current)
    return () => {
      alive = false
      observer.disconnect()
    }
  }, [])

  // Draw the thread with one eased motion across both layers (behind and in front of the photo)
  useEffect(() => {
    const start = performance.now()
    let frameId
    const frame = (now) => {
      introRef.current = clamp01((now - start - THREAD_START) / THREAD_TIME)
      paint()
      if (introRef.current < 1) frameId = requestAnimationFrame(frame)
    }
    frameId = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(frameId)
  }, [])

  // Scroll effect: the hero is pinned inside a taller track; progress follows the scrollbar
  useEffect(() => {
    let frameId = 0
    const update = () => {
      frameId = 0
      const track = trackRef.current
      const range = track.offsetHeight - window.innerHeight
      const p = range > 0 ? clamp01(-track.getBoundingClientRect().top / range) : 0
      scrollRef.current = {
        a: phase(p, PHASES.rewind),
        b: phase(p, PHASES.move),
        c: phase(p, PHASES.beam),
        d: phase(p, PHASES.open),
      }
      paint()
    }
    const onScroll = () => {
      if (!frameId) frameId = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const cardTimes = cardTimesRef.current
  const threadSvg = (className, ref, d, length) => (
    <svg className={`thread ${className}`} viewBox={`0 0 ${layout.width} ${layout.height}`} aria-hidden="true">
      <path ref={ref} d={d} pathLength={length} strokeDasharray={length} strokeDashoffset={length} />
    </svg>
  )

  return (
    <div className="hero-track" ref={trackRef}>
      <section
        className={`hero${touch ? ' hero-touch' : ''}`}
        ref={heroRef}
        style={{
          '--meet-start': `${MEET_START}ms`,
          '--avatar-start': `${AVATAR_START}ms`,
          '--avatar-time': `${AVATAR_TIME}ms`,
          '--meet-time': `${MEET_TIME}ms`,
          '--name-start': `${NAME_START}ms`,
          '--name-time': `${NAME_TIME}ms`,
        }}
      >
        {/* Page backgrounds (themes): a backdrop that fades in, with a word that types itself in
            and/or the video-editing app, or the reel collage */}
        {PAGES.map((p) =>
          p.theme ? (
            <div
              key={p.theme.name}
              ref={(el) => (themeRefs.current[p.theme.name] = el)}
              className={`theme theme-${p.theme.name}`}
              style={{ '--type-start': `${TYPE_START}ms`, '--type-step': `${TYPE_STEP}ms`, '--pop-delay': `${popDelay(p)}ms` }}
              aria-hidden="true"
            >
              {p.theme.word && (
                <span className="theme-word" ref={(el) => (themeWordRefs.current[p.theme.name] = el)}>
                  {[...p.theme.word].map((ch, i) => (
                    <span key={i} style={{ '--i': i }}>
                      {ch}
                    </span>
                  ))}
                </span>
              )}
              {p.theme.editor && <EditorUI els={edEls} />}
              {p.theme.collage && (
                <div className="reel-wall">
                  {REEL_TILES.map((t, i) => (
                    <img
                      key={i}
                      src={t.src}
                      alt=""
                      className={`reel-tile${t.phone ? '' : ' reel-tile-wide'}`}
                      style={{
                        '--left': `${t.left}%`,
                        '--top': `${t.top}%`,
                        ...(t.phone && { '--phone-left': `${t.phone.left}%`, '--phone-top': `${t.phone.top}%` }),
                        zIndex: t.z,
                        '--rotate': `${t.rotate}deg`,
                        '--i': i,
                      }}
                    />
                  ))}
                </div>
              )}
            </div>
          ) : null,
        )}

        {layout && threadSvg('thread-back', backRef, layout.thread.back, layout.thread.splitLength)}

        <h1 className="hero-name">
          <span className="hero-meet">
            <svg viewBox="-10 20 340 150" role="img" aria-label="meet">
              <path ref={meetRef} d={MEET_PATH} pathLength="1" />
            </svg>
          </span>{' '}
          {/* LINGAM sits behind the avatar on the left, CHARAN in front of it a little to the right */}
          <span ref={firstRef} className="hero-first">LINGAM</span>{' '}
          <span ref={lastRef} className="hero-last">CHARAN</span>
        </h1>

        <img ref={photoRef} src={photo} alt="Portrait" className={`hero-photo${media ? ' hero-photo-hidden' : ''}`} />

        {layout && threadSvg('thread-front', frontRef, layout.thread.front, layout.thread.total - layout.thread.splitLength)}

        {/* the cards; on PCs the strip adds no box (cards sit around the avatar), on phones it's a swipe row */}
        <div className="card-strip">
        {CARDS.map((card, i) => {
          const Tag = card.href ? 'a' : 'div'
          const link = card.href ? { href: card.href, target: '_blank', rel: 'noopener noreferrer' } : {}
          return (
          <Tag
            key={i}
            ref={(el) => (cardRefs.current[i] = el)}
            className={`card${card.href ? ' card-link' : ''}${cardTimes ? ' card-in' : ''}`}
            style={{ '--x': `${card.x}%`, '--y': `${card.y}%`, animationDelay: cardTimes ? `${cardTimes[i]}ms` : undefined }}
            aria-keyshortcuts={String(i + 1)}
            {...link}
          >
            {/* its number key (1-5), as a small keycap on the top-left corner */}
            <kbd className="keycap card-key" aria-hidden="true">{i + 1}</kbd>
            <img
              src={card.img}
              alt=""
              className={`card-img${card.contain ? ' card-img-contain' : ''}`}
            />
            <p className="card-text">{card.title}</p>
          </Tag>
          )
        })}
        </div>

        <ConnectCta
          ref={(el) => (cardRefs.current[CTA] = el)}
          className={cardTimes ? 'card-in' : ''}
          style={{ '--x': `${CTA_POS.x}%`, '--y': `${CTA_POS.y}%`, animationDelay: cardTimes ? `${cardTimes[CTA]}ms` : undefined }}
        />

        {/* Description screen, revealed at the end of the scroll by a beam that splits open sideways */}
        <div className="screen" ref={screenRef}>
          <div className="screen-panel">
            {/* the new page rolls down over the old one, from top to bottom */}
            {under !== null && (
              <div key={`under-${under}-${page}`} className="screen-page screen-page-under" aria-hidden="true">
                <h2 className="screen-title">{PAGES[under].title}</h2>
                <p className="screen-text">{PAGES[under].text}</p>
              </div>
            )}
            <div
              key={page}
              className={`screen-page${under !== null ? ' screen-page-roll' : ''}`}
              onAnimationEnd={(e) => e.target === e.currentTarget && setUnder(null)}
            >
              <h2 className="screen-title">{PAGES[page].title}</h2>
              <p className="screen-text">{PAGES[page].text}</p>
            </div>
            {under !== null && <span key={`roller-${page}`} className="screen-roller" aria-hidden="true" />}
          </div>
          <span className="screen-beam screen-beam-left" aria-hidden="true" />
          <span className="screen-beam screen-beam-right" aria-hidden="true" />
        </div>

        {/* Pictures that replace the avatar on some pages (crossfade) */}
        {PAGES.map((p, i) =>
          p.media?.src ? (
            <img
              key={i}
              src={p.media.src}
              alt={p.media.alt}
              className={`page-media${p.media.framed ? ' page-media-framed' : ''}${p.media.reveal === 'after-word' ? ' page-media-pop' : ''}${i === page ? ' is-shown' : ''}`}
              style={{ ...p.media.style, ...(p.media.reveal === 'after-word' ? { '--pop-delay': `${popDelay(p)}ms` } : {}) }}
            />
          ) : null,
        )}

        {/* Tutorial vignette, on every visit: when a step starts, the scene dims with soft spotlights
            on the keys (and, for step 2, on both page arrows, which pulse) and clears within 2 s.
            The prompt in words is for screen readers. Placed before the arrows so step 2 can make
            them pulse. */}
        {tutStep === 1 && (
          <div className="tut tut-1 is-active">
            {/* with a keyboard, step 1 also spotlights the cards' number keys and "Let's connect" (Space) */}
            <span className="tut-dim" style={!touch && layout ? { '--spots': spotsMask(layout.spots) } : undefined} />
            <span className="tut-sr">
              {touch ? 'Scroll to explore' : "Press S or scroll to explore. Press 1 to 5 to open a card, or Space for Let's connect"}
            </span>
          </div>
        )}
        {tutStep === 2 && (
          <div className="tut tut-2 is-active">
            <span className="tut-dim" />
            <span className="tut-sr">
              {touch ? 'Tap the arrows to switch pages' : 'Press A or D, or the arrow keys, to switch pages'}
            </span>
          </div>
        )}

        {/* Previous / next page arrows at the screen edges */}
        <button type="button" className="page-arrow page-arrow-prev" aria-label="Previous page" aria-keyshortcuts="A ArrowLeft" onClick={() => goTo(page - 1)}>
          <svg viewBox="0 0 87 100" aria-hidden="true">
            <polygon points="87,0 0,50 87,100" />
          </svg>
          <kbd className="keycap" aria-hidden="true">A</kbd>
        </button>
        <button type="button" className="page-arrow page-arrow-next" aria-label="Next page" aria-keyshortcuts="D ArrowRight" onClick={() => goTo(page + 1)}>
          <svg viewBox="0 0 87 100" aria-hidden="true">
            <polygon points="0,0 87,50 0,100" />
          </svg>
          <kbd className="keycap" aria-hidden="true">D</kbd>
        </button>

        {/* Scroll arrows: down (bottom centre) in the hero plays the scroll effect to the pages, like S;
            up (top centre) on the pages plays it back to the hero, like W. After the tutorial so
            step 1 can make the down arrow pulse. */}
        <button type="button" className="scroll-arrow scroll-arrow-down" aria-label="Scroll to the pages" aria-keyshortcuts="S" onClick={() => scrollEffect(1)}>
          <kbd className="keycap" aria-hidden="true">S</kbd>
          <svg viewBox="0 0 100 87" aria-hidden="true">
            <polygon points="0,0 100,0 50,87" />
          </svg>
        </button>
        <button type="button" className="scroll-arrow scroll-arrow-up" aria-label="Back to the top" aria-keyshortcuts="W" onClick={() => scrollEffect(-1)}>
          <svg viewBox="0 0 100 87" aria-hidden="true">
            <polygon points="50,0 100,87 0,87" />
          </svg>
          <kbd className="keycap" aria-hidden="true">W</kbd>
        </button>

      </section>
    </div>
  )
}

function ContactIcon({ name }) {
  const common = { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }
  if (name === 'whatsapp') {
    return (
      <svg {...common}>
        <path d="M3.5 20.5l1.3-4.1A8.5 8.5 0 1 1 8 19.3l-4.5 1.2z" />
        <path d="M9 8.6c.2 3.2 3 6 6.3 6.3l1.1-1.5-2.1-1-1 .9c-1.2-.5-2.2-1.6-2.7-2.8l.9-1-1-2.1L9 8.6z" />
      </svg>
    )
  }
  if (name === 'instagram') {
    return (
      <svg {...common}>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.4" cy="6.6" r="0.6" fill="currentColor" />
      </svg>
    )
  }
  return (
    <svg {...common}>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M8 10.5V16.5" />
      <circle cx="8" cy="7.5" r="0.6" fill="currentColor" />
      <path d="M12 16.5v-6M12 13c0-1.5 1.1-2.6 2.5-2.6S17 11.5 17 13v3.5" />
    </svg>
  )
}

// Spotlight holes for tutorial step 1, as mask layers (with a trailing comma: .tut-1 .tut-dim
// appends the keys' own spotlight after them)
function spotsMask({ keys, cta }) {
  const hole = (r, x, y, clear) => `radial-gradient(circle ${r}px at ${x}px ${y}px, transparent ${clear}%, #000 100%), `
  // the CTA's hole reaches its corners: clear out to its half-diagonal
  const ctaR = Math.hypot(cta.width, cta.height) / 2 / 0.6
  return keys.map((k) => hole(k.r, k.x, k.y, 45)).join('') + hole(ctaR, cta.left + cta.width / 2, cta.top + cta.height / 2, 60)
}

// A card (or the CTA) can be used from the keyboard once the intro has drawn it and while the
// rewind hasn't shrunk it away
function cardIsShown(hero, el) {
  return hero.classList.contains('hero-intro-done') && el.style.pointerEvents !== 'none'
}

// One button; hovering (mouse) or clicking/tapping it opens the three contact options.
// The space bar toggles it too, while it is on screen.
function ConnectCta({ ref, className, style }) {
  const [open, setOpen] = useState(false)
  const wrapRef = useRef(null)
  const pointerRef = useRef('')

  useEffect(() => {
    const onKey = (e) => {
      if (e.code !== 'Space' || e.repeat || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return
      // typing in a field is left alone; when "Let's connect" itself has focus, the button's own
      // Space press toggles it. Any other focus (say, a card link after a click) doesn't block it.
      if (e.target.closest?.('input, textarea, select, [contenteditable="true"]')) return
      const wrap = wrapRef.current
      if (wrap?.contains(e.target)) return
      const hero = wrap?.closest('.hero')
      if (!hero || !cardIsShown(hero, wrap)) return
      e.preventDefault()
      setOpen((o) => !o)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    if (!open) return
    const onDown = (e) => {
      if (!wrapRef.current.contains(e.target)) setOpen(false)
    }
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div
      ref={(el) => {
        wrapRef.current = el
        ref(el)
      }}
      className={`cta${open ? ' cta-open' : ''} ${className}`}
      style={style}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setOpen(false)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
    >
      <button
        type="button"
        className="cta-button"
        aria-haspopup="true"
        aria-expanded={open}
        aria-keyshortcuts="Space"
        onPointerDown={(e) => (pointerRef.current = e.pointerType)}
        onClick={() => {
          // a mouse already opened it on hover; touch and keyboard toggle it
          if (pointerRef.current === 'mouse') setOpen(true)
          else setOpen((o) => !o)
          pointerRef.current = ''
        }}
      >
        <span>Let's</span>
        <span>connect</span>
      </button>
      <kbd className="keycap cta-key" aria-hidden="true">Space</kbd>
      <div className="cta-menu">
        <ul>
          {CONTACTS.map((c) => (
            <li key={c.label}>
              <a href={c.href} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1}>
                <ContactIcon name={c.icon} />
                {c.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function easeInOutCubic(x) {
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2
}

function App() {
  const inkRef = useRef(null)
  const trailRef = useRef(null)
  const [heroOn, setHeroOn] = useState(false) // hero starts as the hello trail fades
  const [done, setDone] = useState(false) // hello fully gone

  useEffect(() => {
    // Preload the hero photo so it's ready to pop in when the intro ends
    new Image().src = photo

    const ink = inkRef.current
    const trail = trailRef.current
    const length = ink.getTotalLength()
    ink.style.strokeDasharray = `${length} ${length}`

    let frameId
    let start = null
    let heroStarted = false

    const animate = (now) => {
      if (start === null) start = now
      const elapsed = now - start

      if (elapsed < DRAW_TIME) {
        // Draw in
        const drawn = length * easeInOutCubic(elapsed / DRAW_TIME)
        ink.style.strokeDashoffset = `${length - drawn}`
      } else if (elapsed < DRAW_TIME + HOLD_TIME) {
        // Hold
        ink.style.strokeDashoffset = '0'
      } else if (elapsed < DRAW_TIME + HOLD_TIME + VANISH_TIME) {
        // Erase from the start, with a beige trail following the erased edge
        const progress = easeInOutCubic((elapsed - DRAW_TIME - HOLD_TIME) / VANISH_TIME)
        const erased = length * progress
        ink.style.strokeDashoffset = `${-erased}`

        const trailStart = Math.max(0, erased - TRAIL_LENGTH)
        trail.style.strokeDasharray = `0 ${trailStart} ${erased - trailStart} ${length}`
        trail.style.opacity = progress > 0.9 ? `${(1 - progress) / 0.1}` : '1'

        if (!heroStarted && progress >= HERO_AT) {
          heroStarted = true
          setHeroOn(true)
        }
      } else {
        setHeroOn(true)
        setDone(true)
        return
      }

      frameId = requestAnimationFrame(animate)
    }

    frameId = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frameId)
  }, [])

  return (
    <main>
      {heroOn && <Hero />}
      {!done && (
        <section className="stage">
          <svg
            className="hello"
            viewBox="0 135 1600 310"
            role="img"
            aria-label="hello"
          >
            <path ref={inkRef} d={HELLO_PATH} className="hello-ink" />
            <path ref={trailRef} d={HELLO_PATH} className="hello-trail" />
          </svg>
        </section>
      )}
    </main>
  )
}

export default App
