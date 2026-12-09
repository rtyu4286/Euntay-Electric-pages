/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import { motion, MotionConfig } from 'motion/react';
import { Globe, ChevronRight, Box, MapPin, Phone, Mail } from 'lucide-react';

type Lang = 'zh' | 'en';

const LineIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 44 48" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path
      d="M44 21.3C44 10.1 34.1 1 22 1C9.9 1 0 10.1 0 21.3C0 31.4 7.3 39.9 17.1 41.3C17.8 41.4 18.8 41.7 19 42.3C19.2 42.8 19.1 43.7 19 44.2L18.7 46C18.6 46.5 18.3 48.1 20.6 47.1C22.9 46.1 33.1 39.8 37.6 34.6C41.6 30.2 44 26 44 21.3Z"
      fill="white"
    />
    <path
      d="M8.7 16.3h2.1v8.3h3.5v2.1H8.7V16.3z M15.7 16.3h2.1v10.4h-2.1V16.3z M20.0 16.3h2.1l3.5 5.5v-5.5h2.1v10.4h-2.1l-3.5-5.5v5.5h-2.1V16.3z M29.7 16.3h5.6v2.1h-3.5v2.0h3.0v2.1h-3.0v2.1h3.5v2.1h-5.6V16.3z"
      fill="#00B900"
    />
  </svg>
);

const FacebookIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <path d="M13.5 21v-8.2h2.75l.41-3.2H13.5V7.55c0-.93.26-1.56 1.59-1.56h1.7V3.13c-.29-.04-1.3-.13-2.48-.13-2.45 0-4.13 1.5-4.13 4.25v2.35H7.4v3.2h2.78V21h3.32Z" />
  </svg>
);

const LinkedInIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.45 13.02C20.45 9.88 18.77 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.45V13.02Z" />
  </svg>
);

const YouTubeIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46a2.75 2.75 0 0 0-1.94 1.95C2 8.92 2 12.5 2 12.5s0 3.58.42 5.31a2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95C22 16.08 22 12.5 22 12.5s0-3.58-.42-5.31ZM10 15.65V9.35L15.2 12.5 10 15.65Z" />
  </svg>
);

const Logo = ({ className }: { className?: string }) => (
  <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="112 112 436 390" className={className} role="img" aria-label="運泰電機 EUNTAY Logo">
    <path d="M0 0 C2.04829497 1.90839391 4.15082472 3.71437226 6.29296875 5.515625 C27.95780243 24.58586782 44.69351843 54.31041329 52.23046875 82.078125 C52.23046875 82.738125 52.23046875 83.398125 52.23046875 84.078125 C-37.19953125 84.408125 -126.62953125 84.738125 -218.76953125 85.078125 C-229.81437827 113.79472725 -232.26125686 144.01302688 -220.171875 172.96875 C-219.70910156 173.99484375 -219.24632812 175.0209375 -218.76953125 176.078125 C-218.25519531 177.22796875 -217.74085938 178.3778125 -217.2109375 179.5625 C-213.29138305 187.85421333 -208.59186039 195.00463546 -202.76953125 202.078125 C-202.05925781 202.94179688 -201.34898437 203.80546875 -200.6171875 204.6953125 C-181.57556898 226.8014953 -153.79446188 240.62914648 -124.76953125 243.078125 C-91.96369809 245.05911633 -63.34763967 234.04948513 -38.64453125 212.765625 C-30.47495445 205.2254859 -23.81161161 196.64145247 -18.046875 187.16015625 C-16.76953125 185.078125 -16.76953125 185.078125 -15.76953125 184.078125 C-13.71396464 183.98398813 -11.65512944 183.96069502 -9.59741211 183.96459961 C-8.63158958 183.96438057 -8.63158958 183.96438057 -7.64625549 183.9641571 C-5.50892822 183.96485615 -3.37168712 183.97264809 -1.234375 183.98046875 C0.2439316 183.98233296 1.72223882 183.98375685 3.20054626 183.98475647 C7.09845677 183.98858141 10.99633024 183.99841148 14.89422607 184.00946045 C18.86893208 184.01967508 22.84364404 184.0242542 26.81835938 184.02929688 C34.62241275 184.04003378 42.42643557 184.05710991 50.23046875 184.078125 C48.0097664 191.83206543 45.23699487 198.9346861 41.73046875 206.203125 C40.93805786 207.84692139 40.93805786 207.84692139 40.12963867 209.52392578 C35.60913868 218.68894126 30.43739515 226.97914265 24.23046875 235.078125 C23.55242187 235.9959375 22.874375 236.91375 22.17578125 237.859375 C11.04146907 252.24300008 -2.52368687 265.16523995 -17.76953125 275.078125 C-18.65922607 275.66231201 -18.65922607 275.66231201 -19.56689453 276.25830078 C-58.56550626 301.54869423 -105.66349522 310.7718217 -151.34375 301.60546875 C-165.88609675 298.44408902 -179.4337008 293.64885857 -192.76953125 287.078125 C-193.43178711 286.75585938 -194.09404297 286.43359375 -194.77636719 286.1015625 C-204.4657407 281.33677312 -213.19777882 275.62756611 -221.76953125 269.078125 C-222.69121094 268.38203125 -223.61289063 267.6859375 -224.5625 266.96875 C-260.66584209 238.59802919 -282.20057206 197.65529269 -289.01953125 152.640625 C-294.20707292 105.6723423 -281.87907231 58.90535563 -252.27929688 21.91503906 C-248.31994954 17.09774776 -244.1010198 12.56339421 -239.76953125 8.078125 C-238.96 7.21703125 -238.15046875 6.3559375 -237.31640625 5.46875 C-175.86247988 -58.36403803 -64.36404367 -60.05910764 0 0 Z M-224.53125 7.9921875 C-226.62407491 9.94256883 -228.77251666 11.79443867 -230.95703125 13.640625 C-234.96745478 17.16469498 -238.42208927 20.92112891 -241.76953125 25.078125 C-242.20281738 25.61550293 -242.63610352 26.15288086 -243.08251953 26.70654297 C-270.96199573 61.63382983 -283.69193445 104.98085376 -279.30078125 149.5078125 C-274.44459023 189.48786197 -254.40831597 228.95349013 -223.26953125 254.828125 C-221.44418682 256.25507043 -219.61079688 257.6717835 -217.76953125 259.078125 C-216.84785156 259.81546875 -215.92617187 260.5528125 -214.9765625 261.3125 C-207.05514215 267.51280203 -198.66786695 272.44465926 -189.76953125 277.078125 C-189.15207031 277.40055176 -188.53460938 277.72297852 -187.8984375 278.05517578 C-149.50252843 297.77952584 -104.7107967 299.58623695 -63.96484375 286.58203125 C-39.82568714 278.43309619 -19.56781273 264.97221494 -0.76953125 248.078125 C-0.0940625 247.47613281 0.58140625 246.87414062 1.27734375 246.25390625 C15.70620479 232.61519713 27.25889955 214.13662394 35.23046875 196.078125 C35.23046875 195.418125 35.23046875 194.758125 35.23046875 194.078125 C29.62046875 194.078125 24.01046875 194.078125 18.23046875 194.078125 C17.11671875 196.264375 16.00296875 198.450625 14.85546875 200.703125 C8.03576317 213.65644623 -0.64148499 224.57496591 -10.76953125 235.078125 C-11.48496094 235.85671875 -12.20039063 236.6353125 -12.9375 237.4375 C-37.01752292 262.91804959 -74.14368834 277.25198821 -108.7890625 278.36328125 C-122.34814629 278.6110974 -135.5640831 278.33421938 -148.76953125 275.078125 C-149.46900879 274.90651855 -150.16848633 274.73491211 -150.88916016 274.55810547 C-176.97343491 267.92892004 -199.16691928 255.60367038 -218.76953125 237.078125 C-220.07857422 235.88316406 -220.07857422 235.88316406 -221.4140625 234.6640625 C-247.10999954 210.32828235 -262.6754661 173.32604995 -263.76953125 138.078125 C-263.80949219 136.94761719 -263.84945312 135.81710937 -263.890625 134.65234375 C-264.6041589 94.90430837 -250.37018973 56.83847501 -222.76953125 28.078125 C-221.95097656 27.19640625 -221.13242188 26.3146875 -220.2890625 25.40625 C-202.39123686 6.68887843 -179.08056058 -5.93669678 -154.20703125 -12.671875 C-153.47621338 -12.87079346 -152.74539551 -13.06971191 -151.99243164 -13.2746582 C-140.31694613 -16.25849295 -128.60561528 -17.29127791 -116.58203125 -17.234375 C-114.68529663 -17.22591553 -114.68529663 -17.22591553 -112.75024414 -17.21728516 C-102.50547801 -17.08544832 -92.74258168 -16.27894415 -82.76953125 -13.921875 C-81.59898193 -13.64778809 -81.59898193 -13.64778809 -80.40478516 -13.36816406 C-53.60063956 -6.80322352 -30.40894063 6.91772561 -10.76953125 26.078125 C-10.06828125 26.7175 -9.36703125 27.356875 -8.64453125 28.015625 C4.6012676 40.40685618 14.38975441 57.4224727 21.23046875 74.078125 C26.84046875 74.078125 32.45046875 74.078125 38.23046875 74.078125 C24.10791164 34.44385182 -5.37839837 1.3281072 -43.27099609 -17.14111328 C-102.63533342 -45.00328023 -175.69480521 -37.56717998 -224.53125 7.9921875 Z M-205.76953125 25.078125 C-206.57003906 25.74328125 -207.37054688 26.4084375 -208.1953125 27.09375 C-236.52667681 51.49396806 -251.60254843 86.28394265 -254.76953125 123.078125 C-257.31990097 158.88956646 -243.79709466 194.20959311 -220.89453125 221.328125 C-211.74095733 231.84462299 -201.61685462 240.64967544 -189.76953125 248.078125 C-189.16657227 248.45710938 -188.56361328 248.83609375 -187.94238281 249.2265625 C-172.0798685 259.02859312 -155.06933577 264.77900531 -136.76953125 268.078125 C-135.72023438 268.27148438 -134.6709375 268.46484375 -133.58984375 268.6640625 C-117.44266533 270.41416568 -100.54962376 270.04705736 -84.76953125 266.078125 C-84.07891602 265.90651855 -83.38830078 265.73491211 -82.67675781 265.55810547 C-61.48419813 260.17090095 -42.29045071 250.49734939 -25.76953125 236.078125 C-24.79371094 235.23507812 -23.81789063 234.39203125 -22.8125 233.5234375 C-13.59985118 225.41764465 -6.18923469 216.37130027 0.66796875 206.203125 C1.30629639 205.25711426 1.30629639 205.25711426 1.95751953 204.29199219 C4.13120728 200.99319451 5.93078481 197.81382856 7.23046875 194.078125 C1.55560716 193.10990217 -4.19259587 192.25872559 -9.76953125 194.078125 C-14.49512208 197.71099296 -17.46160305 203.10397015 -20.53515625 208.12109375 C-34.07993031 229.59556149 -62.60673106 244.35832456 -86.76953125 250.078125 C-119.77071362 257.06268249 -154.02388693 252.30922524 -182.76953125 234.078125 C-187.31851572 230.99888657 -191.56335065 227.60626009 -195.76953125 224.078125 C-196.589375 223.41039062 -197.40921875 222.74265625 -198.25390625 222.0546875 C-220.53191416 203.23361185 -234.38758768 173.73161456 -237.76953125 145.078125 C-239.90381383 112.44763297 -233.51377761 81.07223336 -212.76953125 55.078125 C-212.35687012 54.55331543 -211.94420898 54.02850586 -211.51904297 53.48779297 C-205.32019739 45.65125609 -198.83419441 39.06463191 -190.76953125 33.078125 C-189.98191406 32.47613281 -189.19429688 31.87414062 -188.3828125 31.25390625 C-161.95419827 11.81467761 -129.02900949 4.73781246 -96.76953125 9.203125 C-71.83121387 13.10845973 -48.96190075 24.62968139 -30.76953125 42.078125 C-29.92390625 42.8825 -29.07828125 43.686875 -28.20703125 44.515625 C-27.00046875 45.7840625 -27.00046875 45.7840625 -25.76953125 47.078125 C-24.77179688 48.10099609 -24.77179688 48.10099609 -23.75390625 49.14453125 C-18.44019947 54.7745301 -14.38590948 60.55221156 -10.49609375 67.1953125 C-9.92632812 68.14664063 -9.3565625 69.09796875 -8.76953125 70.078125 C-8.36863281 70.85929687 -7.96773437 71.64046875 -7.5546875 72.4453125 C-5.12563034 74.66707594 -3.01024301 74.48745915 0.18164062 74.4296875 C0.91962891 74.39617187 1.65761719 74.36265625 2.41796875 74.328125 C3.16755859 74.31007813 3.91714844 74.29203125 4.68945312 74.2734375 C6.53700585 74.22636609 8.38390034 74.15462266 10.23046875 74.078125 C3.94944191 53.25652102 -13.84364307 33.83552651 -30.76953125 21.078125 C-31.73246094 20.34980469 -32.69539062 19.62148437 -33.6875 18.87109375 C-52.10115995 5.54511171 -72.39851722 -3.02028033 -94.76953125 -6.921875 C-95.78015625 -7.10621094 -96.79078125 -7.29054687 -97.83203125 -7.48046875 C-137.39112812 -11.91516909 -175.38541791 -0.62036196 -205.76953125 25.078125 Z M-201.57421875 56.1328125 C-206.55336442 61.87430245 -209.99870426 67.29063643 -213.76953125 74.078125 C-149.08953125 74.078125 -84.40953125 74.078125 -17.76953125 74.078125 C-21.06242959 68.15090799 -23.79395946 63.38940981 -28.14453125 58.453125 C-28.63147461 57.89318848 -29.11841797 57.33325195 -29.62011719 56.75634766 C-30.99358899 55.18803451 -32.37981429 53.63203246 -33.76953125 52.078125 C-34.34445312 51.418125 -34.919375 50.758125 -35.51171875 50.078125 C-45.49031736 39.32398763 -58.56190643 32.05706054 -71.76953125 26.078125 C-72.63835937 25.66949219 -73.5071875 25.26085937 -74.40234375 24.83984375 C-118.39629332 5.52724555 -170.38234986 21.50697639 -201.57421875 56.1328125 Z " fill="#2A8068" transform="translate(413.76953125,181.921875)"/>
    <path d="M0 0 C3.96 0 7.92 0 12 0 C14.9044191 3.02828883 16.33474438 4.96482652 18.1875 8.5625 C18.67379883 9.41626221 19.16009766 10.27002441 19.66113281 11.1496582 C20.65486331 12.89812279 21.63104939 14.65667625 22.58935547 16.42480469 C24.28446277 19.51929964 26.09716872 22.52931036 27.93969727 25.53759766 C29.65017065 28.34408705 31.32138883 31.17433787 33 34 C33.33 22.78 33.66 11.56 34 0 C37.96 0 41.92 0 46 0 C46 19.14 46 38.28 46 58 C41.71 58 37.42 58 33 58 C29.97892014 54.93604455 28.610913 53.12181324 26.75 49.4375 C26.26821289 48.58373779 25.78642578 47.72997559 25.29003906 46.8503418 C24.30580395 45.10256012 23.34049187 43.34398531 22.39453125 41.57519531 C20.71519712 38.474072 18.90598087 35.4679129 17.0625 32.46240234 C15.34974071 29.65686694 13.67880318 26.82598535 12 24 C11.67 35.22 11.34 46.44 11 58 C7.37 58 3.74 58 0 58 C0 38.86 0 19.72 0 0 Z " fill="#C72F86" transform="translate(342,288)"/>
    <path d="M0 0 C14.52 0 29.04 0 44 0 C44 3.63 44 7.26 44 11 C33.77 11 23.54 11 13 11 C13 14.63 13 18.26 13 22 C22.57 22 32.14 22 42 22 C42 25.63 42 29.26 42 33 C32.43 33 22.86 33 13 33 C13 37.95 13 42.9 13 48 C23.56 48 34.12 48 45 48 C45 51.3 45 54.6 45 58 C30.15 58 15.3 58 0 58 C0 38.86 0 19.72 0 0 Z" fill="#C72F86" transform="translate(230,288)"/>
    <path d="M0 0 C3.96 0 7.92 0 12 0 C12.01981934 1.18553467 12.03963867 2.37106934 12.06005859 3.5925293 C12.13625789 8.00029367 12.22495323 12.4077341 12.31738281 16.81518555 C12.35561339 18.72104486 12.39047655 20.62697487 12.421875 22.53295898 C12.46765422 25.27613553 12.5256273 28.01882788 12.5859375 30.76171875 C12.59748871 31.61086349 12.60903992 32.46000824 12.62094116 33.33488464 C12.72713204 37.61279469 12.90728617 41.15178911 15 45 C18.92796278 47.74624516 23.38665081 47.69539455 28 47 C31.2993322 44.69046746 32.2370922 42.84384423 33 39 C33.10825106 37.65789145 33.17472864 36.31193981 33.20532227 34.96582031 C33.22526749 34.18531311 33.24521271 33.40480591 33.26576233 32.60064697 C33.28247482 31.76821472 33.29918732 30.93578247 33.31640625 30.078125 C33.33718735 29.21813904 33.35796844 28.35815308 33.37937927 27.47210693 C33.44463739 24.73148402 33.50364917 21.99076725 33.5625 19.25 C33.60570781 17.3893133 33.64932282 15.52863602 33.69335938 13.66796875 C33.80029442 9.11207477 33.90162851 4.5560866 34 0 C37.96 0 41.92 0 46 0 C46.09927816 6.26216061 46.17166238 12.52385759 46.21972656 18.78662109 C46.23977468 20.91463202 46.26702054 23.04258832 46.30175781 25.17041016 C46.35057548 28.23874433 46.37303726 31.30634673 46.390625 34.375 C46.41127014 35.31802979 46.43191528 36.26105957 46.45318604 37.23266602 C46.45523428 43.3364245 45.48009087 47.90825859 42 53 C36.50325883 58.35579908 31.18232686 59.36985001 23.6875 59.3125 C22.92856445 59.30686035 22.16962891 59.3012207 21.38769531 59.29541016 C15.37077182 59.16449476 10.19899357 58.88406674 5.4921875 54.640625 C-0.13889319 48.39816983 -0.28128023 42.65059661 -0.1953125 34.66796875 C-0.1924826 33.67622147 -0.18965271 32.68447418 -0.18673706 31.66267395 C-0.17556804 28.50415841 -0.15046927 25.34592943 -0.125 22.1875 C-0.11496597 20.04232181 -0.10584086 17.89713917 -0.09765625 15.75195312 C-0.07563939 10.50119216 -0.0411319 5.25064462 0 0 Z" fill="#C72F86" transform="translate(284,288)"/>
    <path d="M0 0 C2.75604242 2.43560487 4.18616188 5.00329243 5.8190918 8.28173828 C6.35942551 9.3594046 6.89975922 10.43707092 7.45646667 11.5473938 C8.03157486 12.70995697 8.60668304 13.87252014 9.19921875 15.0703125 C9.79981084 16.27455546 10.40087664 17.47856228 11.00239563 18.68234253 C12.25925087 21.20064827 13.51215823 23.72086369 14.76196289 26.24267578 C16.36723918 29.48159518 17.97950041 32.71697171 19.59434795 35.95112801 C20.83399244 38.43456381 22.07136759 40.91912402 23.30790138 43.40410995 C24.19152006 45.17984112 25.07594299 46.95517202 25.96037292 48.73049927 C26.49125015 49.80186127 27.02212738 50.87322327 27.5690918 51.97705078 C28.03969528 52.92508575 28.51029877 53.87312073 28.99516296 54.84988403 C30 57 30 57 30 58 C25.38 58 20.76 58 16 58 C11.05 48.1 6.1 38.2 1 28 C-1.52750535 31.37000714 -3.28421444 34.33643312 -5.13671875 38.078125 C-6.00200195 39.81835938 -6.00200195 39.81835938 -6.88476562 41.59375 C-7.48576493 42.81245668 -8.08667528 44.03120724 -8.6875 45.25 C-9.29975959 46.48455887 -9.91238603 47.71893588 -10.52539062 48.953125 C-12.02053639 51.96696214 -13.51074427 54.98324802 -15 58 C-19.62 58 -24.24 58 -29 58 C-23.24005065 45.71662974 -17.33796299 33.51457269 -11.25830078 21.38623047 C-9.96993113 18.81499061 -8.68599915 16.24156487 -7.40234375 13.66796875 C-6.58098651 12.02591292 -5.75938205 10.38398072 -4.9375 8.7421875 C-4.55529297 7.97574921 -4.17308594 7.20931091 -3.77929688 6.41964722 C-1.11503848 1.11503848 -1.11503848 1.11503848 0 0 Z" fill="#C72F86" transform="translate(465,288)"/>
    <path d="M0 0 C4.77199565 -0.52949541 9.24496834 -0.76059231 14 0 C17.07088817 2.46955455 18.35418746 5.47547692 20 9 C21.11081856 10.82122579 22.2356587 12.63398048 23.375 14.4375 C26 18.73846154 26 18.73846154 26 21 C26.66 21 27.32 21 28 21 C28.23460937 20.34644531 28.46921875 19.69289063 28.7109375 19.01953125 C30.39755459 15.06875848 32.49426475 11.41295742 34.625 7.6875 C35.04523437 6.94693359 35.46546875 6.20636719 35.8984375 5.44335938 C36.92948495 3.62730989 37.96436046 1.81343467 39 0 C43.95 0 48.9 0 54 0 C52.57802099 3.55494752 51.39053843 6.18986482 49.390625 9.328125 C48.88273438 10.12863281 48.37484375 10.92914063 47.8515625 11.75390625 C47.32304688 12.57761719 46.79453125 13.40132813 46.25 14.25 C45.73695313 15.05824219 45.22390625 15.86648438 44.6953125 16.69921875 C43.92574219 17.90771484 43.92574219 17.90771484 43.140625 19.140625 C42.62709473 19.95474854 42.11356445 20.76887207 41.58447266 21.60766602 C40 24 40 24 38.30224609 26.15600586 C33.3964763 32.55543999 33.10673643 38.14980799 33.125 46.0625 C33.104375 47.21427734 33.08375 48.36605469 33.0625 49.55273438 C33.01577063 52.36817888 33.00426964 55.18417096 33 58 C28.71 58 24.42 58 20 58 C20.05542969 56.40414062 20.11085938 54.80828125 20.16796875 53.1640625 C20.34160954 38.37469686 18.36295513 28.76087465 9.44238281 16.91894531 C7.28033745 14.04256134 5.30678212 11.05749717 3.3125 8.0625 C2.66925781 7.14597656 2.02601563 6.22945313 1.36328125 5.28515625 C0 3 0 3 0 0 Z" fill="#C72F86" transform="translate(487,288)"/>
    <path d="M0 0 C15.51 0 31.02 0 47 0 C47 3.63 47 7.26 47 11 C41.39 11 35.78 11 30 11 C30 26.51 30 42.02 30 58 C25.71 58 21.42 58 17 58 C17 42.49 17 26.98 17 11 C11.39 11 5.78 11 0 11 C0 7.37 0 3.74 0 0 Z" fill="#C72F86" transform="translate(395,288)"/>
  </svg>
);

interface LinkItem {
  id: string;
  title: Record<Lang, string>;
  subtitle?: Record<Lang, string>;
  icon: ReactNode;
  iconBg: string;
  accentBorder: string;
  url: string | Record<Lang, string>;
  badge?: string;
  featured?: boolean;
  onlyLang?: Lang;
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

function getInitialLang(): Lang {
  if (typeof window === 'undefined') return 'zh';
  const param = new URLSearchParams(window.location.search).get('lang');
  if (param === 'en' || param === 'zh') return param;
  try {
    const saved = window.localStorage.getItem('euntay.lang');
    if (saved === 'en' || saved === 'zh') return saved;
  } catch {
    // Ignore storage access errors in private mode
  }
  const browserLang = (navigator.language || '').toLowerCase();
  return browserLang.startsWith('zh') ? 'zh' : 'en';
}

export default function App() {
  const [lang, setLang] = useState<Lang>(getInitialLang);
  const isEn = lang === 'en';

  useEffect(() => {
    document.documentElement.lang = isEn ? 'en' : 'zh-Hant';
    document.title = isEn
      ? 'EUNTAY Electric | Official Links'
      : '運泰電機 EUNTAY Electric｜官方數位入口';
  }, [isEn]);

  const handleLangChange = (nextLang: Lang) => {
    if (nextLang === lang) return;
    setLang(nextLang);
    try {
      window.localStorage.setItem('euntay.lang', nextLang);
    } catch {
      // Ignore storage access errors
    }
    try {
      if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
        window.gtag('event', 'lang_change', { lang: nextLang });
      }
    } catch {
      // Ignore analytics failures
    }
  };

  const primaryLinks: LinkItem[] = [
    {
      id: 'website',
      title: {
        zh: '運泰電機 EUNTAY 官方網站',
        en: 'EUNTAY Official Website'
      },
      icon: <Globe className="w-[18px] h-[18px] text-white" />,
      iconBg: 'linear-gradient(135deg, #2EA885 0%, #1D6B56 100%)',
      accentBorder: 'rgba(46, 168, 133, 0.72)',
      url: {
        zh: 'https://www.euntay.com.tw/',
        en: 'https://www.euntay.tw/'
      }
    },
    {
      id: 'catalog',
      title: {
        zh: '瀏覽最新3D電子型錄',
        en: 'Explore 3D E-Catalog'
      },
      subtitle: {
        zh: '互動檢視捲對捲產線與全系列規格',
        en: 'Interactive Roll-to-Roll Line & Specs'
      },
      icon: <Box className="w-[18px] h-[18px] text-white" />,
      iconBg: 'linear-gradient(135deg, #C72F86 0%, #4F46E5 100%)',
      accentBorder: 'rgba(245, 179, 216, 0.78)',
      url: {
        zh: 'https://ecatalog.euntayelectric.com/',
        en: 'https://ecatalog.euntayelectric.com/?lang=en'
      },
      badge: 'NEW',
      featured: true
    },
    {
      id: 'line',
      title: {
        zh: '加 Line 立即詢價 !!',
        en: 'Inquire on LINE'
      },
      subtitle: {
        zh: '線上業務快速回覆與技術諮詢',
        en: 'Fast quotation & technical support'
      },
      icon: <LineIcon className="w-[18px] h-[18px]" />,
      iconBg: 'linear-gradient(135deg, #06C755 0%, #009E3C 100%)',
      accentBorder: 'rgba(6, 199, 85, 0.72)',
      url: 'https://line.me/R/ti/p/@292zoclw',
      onlyLang: 'zh'
    }
  ];

  const visiblePrimaryLinks = primaryLinks.filter((item) => !item.onlyLang || item.onlyLang === lang);

  const secondaryLinks: LinkItem[] = [
    {
      id: 'facebook',
      title: { zh: 'Facebook', en: 'Facebook' },
      icon: <FacebookIcon className="w-4 h-4 text-white" />,
      iconBg: 'linear-gradient(135deg, #2D88FF 0%, #1877F2 100%)',
      accentBorder: 'rgba(45, 136, 255, 0.68)',
      url: 'https://www.facebook.com/EuntayOfficial'
    },
    {
      id: 'linkedin',
      title: { zh: 'LinkedIn', en: 'LinkedIn' },
      icon: <LinkedInIcon className="w-4 h-4 text-white" />,
      iconBg: 'linear-gradient(135deg, #0E76A8 0%, #0A5380 100%)',
      accentBorder: 'rgba(14, 118, 168, 0.72)',
      url: 'https://linkedin.com/company/euntayofficial'
    },
    {
      id: 'youtube',
      title: { zh: 'YouTube', en: 'YouTube' },
      icon: <YouTubeIcon className="w-4 h-4 text-white" />,
      iconBg: 'linear-gradient(135deg, #FF3B30 0%, #C62828 100%)',
      accentBorder: 'rgba(255, 59, 48, 0.68)',
      url: 'https://www.youtube.com/@euntayelectrictaiwan5452'
    },
    {
      id: 'map',
      title: { zh: 'Google 地圖', en: 'Google Maps' },
      icon: <MapPin className="w-4 h-4 text-white" />,
      iconBg: 'linear-gradient(135deg, #64748B 0%, #334155 100%)',
      accentBorder: 'rgba(148, 163, 184, 0.68)',
      url: 'https://maps.app.goo.gl/J9CdRqnuG4nGQcuX7'
    }
  ];

  const handleLinkClick = (linkId: string, linkTitle: string, linkUrl?: string) => {
    try {
      if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
        window.gtag('event', 'click', {
          event_category: 'outbound_link',
          event_label: linkTitle,
          link_id: linkId,
          link_url: linkUrl,
          lang,
          transport_type: 'beacon'
        });
      }
    } catch {
      // Ignore analytics failures so navigation is never blocked
    }
  };

  const cardVariants = {
    initial: { opacity: 0, y: 12 },
    animate: (index: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring' as const,
        stiffness: 120,
        damping: 17,
        delay: index * 0.05
      }
    }),
    hover: {
      y: -2,
      transition: {
        type: 'spring' as const,
        stiffness: 420,
        damping: 26
      }
    },
    tap: {
      y: 0,
      transition: {
        type: 'spring' as const,
        stiffness: 420,
        damping: 26
      }
    }
  };

  const iconVariants = {
    initial: { scale: 1, rotate: 0 },
    hover: {
      scale: 1.08,
      rotate: [0, -5, 5, 0],
      transition: { duration: 0.32, ease: 'easeInOut' as const }
    }
  };

  const chevronVariants = {
    initial: { x: 0, opacity: 0.55 },
    hover: {
      x: 3,
      opacity: 1,
      transition: { type: 'spring' as const, stiffness: 320, damping: 16 }
    }
  };

  const bgUrl = `${import.meta.env.BASE_URL}background.webp`;
  const officialWebsiteUrl = isEn ? 'https://www.euntay.tw/' : 'https://www.euntay.com.tw/';
  const contactEmail = isEn ? 'inter-sales@euntay.tw' : 'yunntay@ms15.hinet.net';
  const contactPhoneDisplay = isEn ? '+886-3-2181266' : '03-2181266';

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-dvh w-full flex items-center justify-center sm:p-4">
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45 }}
          className="card-shell w-full min-h-dvh sm:min-h-0 sm:max-w-[490px] sm:rounded-[28px] sm:shadow-[0_24px_80px_rgba(0,0,0,0.75)] overflow-hidden relative flex flex-col justify-center font-sans selection:bg-emerald-600 selection:text-white"
        >
          {/* Full background image without cropping */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: `url("${bgUrl}")`,
              backgroundSize: '100% 100%',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat'
            }}
          />
          {/* Light translucent overlay to preserve background brightness & text readability */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(180deg, rgba(8, 16, 26, 0.16) 0%, rgba(8, 16, 26, 0.28) 65%, rgba(8, 16, 26, 0.42) 100%)'
            }}
          />
          {/* Crisp inner hairline ring */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute inset-0 rounded-[28px] ring-1 ring-inset ring-white/20 pointer-events-none z-20"
          />

          {/* Floating Top-Right Language Switcher */}
          <div
            role="group"
            aria-label={isEn ? 'Language switcher' : '語言切換'}
            className="absolute top-3.5 right-3.5 z-20 inline-flex items-center p-0.5 rounded-full bg-black/50 border border-white/15 backdrop-blur-md shadow-sm"
          >
            <button
              type="button"
              onClick={() => handleLangChange('zh')}
              aria-pressed={!isEn}
              className={`px-2.5 py-0.5 rounded-full text-[11.5px] font-bold tracking-wide transition-all cursor-pointer ${
                !isEn ? 'bg-[#2A8068] text-white shadow-sm' : 'text-white/65 hover:text-white'
              }`}
            >
              中文
            </button>
            <button
              type="button"
              onClick={() => handleLangChange('en')}
              aria-pressed={isEn}
              className={`px-2.5 py-0.5 rounded-full text-[11.5px] font-bold tracking-wider transition-all cursor-pointer ${
                isEn ? 'bg-[#2A8068] text-white shadow-sm' : 'text-white/65 hover:text-white'
              }`}
              style={{ fontFamily: 'var(--font-display)' }}
            >
              EN
            </button>
          </div>

          <div className="px-5 sm:px-6 pt-4 pb-[max(1.1rem,env(safe-area-inset-bottom))] sm:py-5 flex flex-col items-center z-10 relative">
            {/* Logo linking to official website */}
            <motion.a
              href={officialWebsiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={isEn ? 'Visit EUNTAY Official Website' : '前往 運泰電機 EUNTAY 官方網站'}
              onClick={() => handleLinkClick('logo_website', 'Logo 官方網站', officialWebsiteUrl)}
              initial={{ y: -14, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 130, damping: 15, delay: 0.05 }}
              whileHover={{ y: -3, scale: 1.04 }}
              className="relative mb-1.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 rounded-2xl"
            >
              {/* Soft radial light backlight for crisp logo contrast */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-full blur-2xl"
                style={{
                  background:
                    'radial-gradient(circle, rgba(255, 255, 255, 0.36) 0%, rgba(167, 243, 208, 0.16) 48%, rgba(255, 255, 255, 0) 76%)'
                }}
              />
              <Logo className="relative z-10 w-[clamp(118px,17.5dvh,156px)] h-auto mx-auto filter drop-shadow-[0_0_12px_rgba(255,255,255,0.28)] drop-shadow-[0_8px_18px_rgba(0,0,0,0.45)]" />
            </motion.a>

            {/* Title Block */}
            <motion.div
              initial={{ y: -10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 110, damping: 14, delay: 0.12 }}
              className="text-center mb-1"
            >
              <h1
                className="text-[21px] sm:text-[24px] font-black text-white tracking-wider leading-tight"
                style={{ textShadow: '0 4px 14px rgba(0,0,0,0.85)' }}
              >
                {isEn ? 'EUNTAY ELECTRIC' : '運泰電機'}
              </h1>
              <p
                className="text-[12px] sm:text-[13px] font-bold tracking-[0.22em] text-white/80 uppercase mt-0.5"
                style={{
                  fontFamily: 'var(--font-display)',
                  textShadow: '0 2px 8px rgba(0,0,0,0.85)'
                }}
              >
                {isEn ? 'Since 1988 · Taiwan' : 'EUNTAY ELECTRIC'}
              </p>
            </motion.div>

            {/* Subtitle */}
            <motion.p
              initial={{ y: -8, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 110, damping: 14, delay: 0.18 }}
              className="text-[12.5px] sm:text-[13.5px] font-semibold mb-4 text-center tracking-wide leading-snug max-w-[340px] mx-auto"
              style={{
                color: 'var(--brand-emerald-soft)',
                textShadow: '0 2px 10px rgba(0,0,0,0.9)'
              }}
            >
              {isEn
                ? 'Roll-to-Roll Industrial Automation & Web Control'
                : '專注於 Roll to Roll 工業自動化運動控制領域'}
            </motion.p>

            {/* Links Section */}
            <nav aria-label={isEn ? 'Official Links' : '官方連結列表'} className="w-full">
              {/* Primary Full-Width CTAs */}
              <div className="space-y-2.5">
                {visiblePrimaryLinks.map((link, index) => {
                  const resolvedUrl = typeof link.url === 'string' ? link.url : link.url[lang];
                  const resolvedTitle = link.title[lang];
                  const resolvedSubtitle = link.subtitle?.[lang];

                  return (
                    <motion.a
                      key={link.id}
                      href={resolvedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => handleLinkClick(link.id, resolvedTitle, resolvedUrl)}
                      custom={index}
                      initial="initial"
                      animate="animate"
                      whileHover="hover"
                      whileTap="tap"
                      variants={cardVariants}
                      className={`link-card ${
                        link.featured ? 'link-card-featured' : ''
                      } group flex items-center justify-between w-full px-3.5 py-2.5 sm:py-3 rounded-2xl text-white backdrop-blur-lg border shadow-[0_6px_22px_rgba(0,0,0,0.34),inset_0_1px_0_rgba(255,255,255,0.12)] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9cead3]`}
                      style={{ '--card-accent': link.accentBorder } as CSSProperties}
                    >
                      <div className="flex items-center min-w-0">
                        <motion.div
                          variants={iconVariants}
                          className="flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center mr-3 shadow-[0_4px_10px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.28)]"
                          style={{ background: link.iconBg }}
                        >
                          {link.icon}
                        </motion.div>

                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-left text-[15px] sm:text-[15.5px] font-bold tracking-wide text-white truncate">
                              {resolvedTitle}
                            </span>
                            {link.badge && (
                              <span
                                className="flex-shrink-0 px-1.5 py-0.5 text-[10px] font-bold tracking-widest uppercase rounded-full bg-[#C72F86] text-white shadow-[0_0_10px_rgba(199,47,134,0.55)]"
                                style={{ fontFamily: 'var(--font-mono)' }}
                              >
                                {link.badge}
                              </span>
                            )}
                          </div>
                          {resolvedSubtitle && (
                            <p className="text-left text-[11.5px] text-white/65 tracking-wide truncate mt-0.5">
                              {resolvedSubtitle}
                            </p>
                          )}
                        </div>
                      </div>

                      <motion.div
                        variants={chevronVariants}
                        className="flex-shrink-0 flex items-center justify-center text-white/60 group-hover:text-white ml-2"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </motion.div>
                    </motion.a>
                  );
                })}
              </div>

              {/* Secondary 4 Social & Map Links in a Clean 2x2 Grid */}
              <div className="grid grid-cols-2 gap-2.5 mt-2.5">
                {secondaryLinks.map((link, idx) => {
                  const resolvedUrl = typeof link.url === 'string' ? link.url : link.url[lang];
                  const resolvedTitle = link.title[lang];

                  return (
                    <motion.a
                      key={link.id}
                      href={resolvedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => handleLinkClick(link.id, resolvedTitle, resolvedUrl)}
                      custom={idx + visiblePrimaryLinks.length}
                      initial="initial"
                      animate="animate"
                      whileHover="hover"
                      whileTap="tap"
                      variants={cardVariants}
                      className="link-card group flex items-center justify-between w-full px-3 py-2.5 rounded-2xl text-white backdrop-blur-lg border shadow-[0_6px_20px_rgba(0,0,0,0.32),inset_0_1px_0_rgba(255,255,255,0.1)] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9cead3]"
                      style={{ '--card-accent': link.accentBorder } as CSSProperties}
                    >
                      <div className="flex items-center min-w-0">
                        <motion.div
                          variants={iconVariants}
                          className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center mr-2.5 shadow-[0_3px_8px_rgba(0,0,0,0.32),inset_0_1px_0_rgba(255,255,255,0.25)]"
                          style={{ background: link.iconBg }}
                        >
                          {link.icon}
                        </motion.div>
                        <span className="text-left text-[13.5px] sm:text-[14px] font-bold tracking-wide text-white truncate">
                          {resolvedTitle}
                        </span>
                      </div>

                      <motion.div
                        variants={chevronVariants}
                        className="flex-shrink-0 flex items-center justify-center text-white/50 group-hover:text-white ml-1"
                      >
                        <ChevronRight className="w-3.5 h-3.5" />
                      </motion.div>
                    </motion.a>
                  );
                })}
              </div>
            </nav>

            {/* Compact B2B Contact Footer */}
            <motion.footer
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45, duration: 0.4 }}
              className="mt-4 pt-3.5 w-full border-t border-white/15 flex flex-col items-center gap-2 text-white/80"
            >
              <div className="flex flex-wrap items-center justify-center gap-2">
                <a
                  href="tel:+88632181266"
                  onClick={() => handleLinkClick('phone', `Phone ${contactPhoneDisplay}`, 'tel:+88632181266')}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[12px] font-medium bg-slate-900/40 hover:bg-slate-900/60 border border-white/25 hover:border-[#a7f3d0]/65 backdrop-blur-md transition-colors"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  <Phone className="w-3 h-3 text-[#a7f3d0]" />
                  <span>{contactPhoneDisplay}</span>
                </a>
                <a
                  href={`mailto:${contactEmail}`}
                  onClick={() => handleLinkClick('email', `Email ${contactEmail}`, `mailto:${contactEmail}`)}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[12px] font-medium bg-slate-900/40 hover:bg-slate-900/60 border border-white/25 hover:border-[#a7f3d0]/65 backdrop-blur-md transition-colors"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  <Mail className="w-3 h-3 text-[#a7f3d0]" />
                  <span>{contactEmail}</span>
                </a>
              </div>
              <p
                className="text-[11px] text-white/75 tracking-wide text-center"
                style={{ fontFamily: 'var(--font-mono)', textShadow: '0 1px 4px rgba(0,0,0,0.6)' }}
              >
                {isEn
                  ? '© 1988–2026 EUNTAY Electric Co., Ltd.'
                  : '© 1988–2026 運泰電機有限公司 EUNTAY Electric'}
              </p>
            </motion.footer>
          </div>
        </motion.main>
      </div>
    </MotionConfig>
  );
}
