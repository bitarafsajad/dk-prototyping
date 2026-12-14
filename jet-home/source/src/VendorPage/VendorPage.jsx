import { useEffect, useMemo, useRef, useState } from "react";
import Carousel, { SECTIONS } from "../Carousel";
import { ProductModalHost } from "../ProductModal";
import { VENDOR_DATA, VENDOR_INFO, VENDOR_COUPONS, VENDOR_SEARCH } from "./vendorData";
import "./VendorPage.css";

const ARROW =
  "M14.16 18.735L20.21 12.705C20.39 12.525 20.5 12.275 20.5 11.995C20.5 11.715 20.39 11.465 20.21 11.285L14.16 5.265C13.77 4.875 13.14 4.875 12.75 5.265C12.36 5.655 12.36 6.295 12.75 6.675L17.08 10.995H4.5C3.95 10.995 3.5 11.445 3.5 11.995C3.5 12.545 3.95 12.995 4.5 12.995H17.08L12.75 17.315C12.55 17.515 12.46 17.765 12.46 18.025C12.46 18.285 12.56 18.535 12.75 18.735C13.14 19.125 13.77 19.125 14.17 18.735H14.16Z";
const SEARCH =
  "M21.4887 20.29L18.7587 17.57C20.2187 15.87 21.0487 13.68 21.0487 11.42C21.0487 6.22005 16.8187 2.00005 11.6287 2.00005C6.43874 2.00005 2.20874 6.22005 2.20874 11.42C2.20874 16.62 6.42874 20.84 11.6287 20.84C13.6887 20.84 15.6687 20.17 17.2987 18.94L20.0787 21.71C20.2787 21.9 20.5287 22 20.7887 22C21.0487 22 21.2987 21.9 21.4987 21.71C21.8887 21.32 21.8887 20.69 21.4987 20.3L21.4887 20.29ZM16.6787 16.85C15.2987 18.13 13.5087 18.83 11.6387 18.83C7.54874 18.83 4.21874 15.5 4.21874 11.41C4.21874 7.32005 7.54874 3.99005 11.6387 3.99005C15.7287 3.99005 19.0587 7.32005 19.0587 11.41C19.0587 13.46 18.1987 15.44 16.6887 16.84L16.6787 16.85ZM16.5087 10.35C16.4287 10.37 16.3587 10.39 16.2787 10.39C15.9587 10.39 15.6687 10.19 15.5687 9.87005C15.1987 8.71005 14.2787 7.81005 13.1087 7.46005C12.7087 7.34005 12.4887 6.92005 12.6087 6.52005C12.7287 6.12005 13.1487 5.90005 13.5487 6.02005C15.1787 6.52005 16.4687 7.78005 16.9987 9.41005C17.1287 9.80005 16.9087 10.23 16.5187 10.35H16.5087Z";
const MIC =
  "M7.47 10.92V6.3C7.47 3.92 9.42 2 11.82 2H12.17C14.16 2 15.85 3.32 16.36 5.13C16.43 5.38 16.24 5.62 15.98 5.62H14.85C14.51 5.62 14.23 5.89 14.23 6.23C14.23 6.57 14.51 6.84 14.85 6.84H15.89C16.24 6.84 16.52 7.12 16.52 7.46C16.52 7.8 16.24 8.08 15.89 8.08H14.85C14.51 8.08 14.23 8.35 14.23 8.69C14.23 9.03 14.51 9.3 14.85 9.3H15.89C16.24 9.3 16.52 9.58 16.52 9.92C16.52 10.26 16.24 10.54 15.89 10.54H14.85C14.51 10.54 14.23 10.81 14.23 11.15C14.23 11.49 14.51 11.76 14.85 11.76H15.93C16.2 11.76 16.39 12.02 16.3 12.26C15.73 13.97 14.09 15.2 12.17 15.2H11.82C9.42 15.2 7.47 13.28 7.47 10.9V10.92ZM19.53 9.83C19 9.83 18.56 10.26 18.56 10.79C18.56 14.36 15.62 17.27 12 17.27C8.38 17.27 5.44 14.36 5.44 10.78C5.44 10.25 5.01 9.82 4.47 9.82C3.93 9.82 3.5 10.25 3.5 10.78C3.5 15.08 6.8 18.64 11.03 19.11V21.04C11.03 21.57 11.46 22 12 22C12.54 22 12.97 21.57 12.97 21.04V19.11C17.2 18.63 20.5 15.08 20.5 10.78C20.5 10.25 20.07 9.82 19.53 9.82V9.83Z";
const STAR =
  "M13.3486 5.71575L10.6152 5.32242C10.4619 5.30242 10.3286 5.20909 10.2552 5.06242L9.03525 2.62242C9.03525 2.62242 9.03525 2.62242 9.03525 2.61575C8.92191 2.40909 8.74858 2.23575 8.54191 2.12242C7.97525 1.83575 7.27525 2.05575 6.97525 2.62242L5.75525 5.06242C5.68191 5.20242 5.54858 5.30242 5.38858 5.32242L2.66191 5.71575C2.39525 5.75575 2.16858 5.86909 1.99525 6.05575C1.77525 6.27575 1.66858 6.56242 1.66858 6.86909C1.66858 7.17575 1.80191 7.45576 2.01525 7.66909L3.99525 9.57576C4.10191 9.67576 4.15525 9.83575 4.12858 9.98909L3.66191 12.6691C3.62191 12.9224 3.66191 13.1758 3.78191 13.3891C3.92858 13.6624 4.16858 13.8624 4.46191 13.9491C4.57525 13.9824 4.68858 14.0024 4.80191 14.0024C4.98858 14.0024 5.16858 13.9558 5.33525 13.8691L7.77525 12.6091C7.91525 12.5358 8.08858 12.5358 8.22858 12.6091L10.6552 13.8624C10.8752 13.9824 11.1219 14.0291 11.3819 13.9891C12.0086 13.8891 12.4352 13.2958 12.3352 12.6624L11.8686 9.98909C11.8419 9.82909 11.8886 9.67576 12.0086 9.56909L13.9819 7.67576C14.1686 7.49576 14.2886 7.26242 14.3219 7.00242C14.4019 6.38242 13.9619 5.80909 13.3419 5.72242L13.3486 5.71575Z";
const CHEV = "M10.2198 6.46976C10.5127 6.17687 10.9874 6.17687 11.2803 6.46976C11.5732 6.76265 11.5732 7.23742 11.2803 7.53031L8.81061 10L11.2803 12.4698C11.5732 12.7627 11.5732 13.2374 11.2803 13.5303C10.9874 13.8232 10.5127 13.8232 10.2198 13.5303L7.21979 10.5303C6.9269 10.2374 6.9269 9.76265 7.21979 9.46976L10.2198 6.46976Z";
const TICK = "M12.8599 8.00108L8.96942 11.8916C8.8431 12.0179 8.6831 12.0769 8.5231 12.0769C8.3631 12.0769 8.2031 12.0179 8.07679 11.8916L6.13152 9.94635C5.88731 9.70214 5.88731 9.29793 6.13152 9.05371C6.37573 8.8095 6.77994 8.8095 7.02416 9.05371L8.5231 10.5527L11.9673 7.10845C12.2115 6.86424 12.6157 6.86424 12.8599 7.10845C13.1042 7.35266 13.1042 7.75687 12.8599 8.00108Z";
const LOCK = "M9.5 4.5C10.163 4.5 10.7987 4.76358 11.2676 5.23242C11.7364 5.70126 12 6.33696 12 7V8C12.3978 8 12.7792 8.15815 13.0605 8.43945C13.3419 8.72076 13.5 9.10218 13.5 9.5V13C13.5 13.3978 13.3419 13.7792 13.0605 14.0605C12.7792 14.3419 12.3978 14.5 12 14.5H7C6.60218 14.5 6.22076 14.3419 5.93945 14.0605C5.65815 13.7792 5.5 13.3978 5.5 13V9.5C5.5 9.10218 5.65815 8.72076 5.93945 8.43945C6.22076 8.15815 6.60218 8 7 8V7C7 6.33696 7.26358 5.70126 7.73242 5.23242C8.20126 4.76358 8.83696 4.5 9.5 4.5ZM9.5 10C9.22386 10 9 10.2239 9 10.5V12C9 12.2761 9.22386 12.5 9.5 12.5C9.77614 12.5 10 12.2761 10 12V10.5C10 10.2239 9.77614 10 9.5 10ZM9.5 5.5C9.10218 5.5 8.72076 5.65815 8.43945 5.93945C8.15815 6.22076 8 6.60218 8 7V8H11V7C11 6.60218 10.8419 6.22076 10.5605 5.93945C10.2792 5.65815 9.89782 5.5 9.5 5.5Z";

/* DeliveryTimeBadge "fast" (≤ 30 min) and DeliveryPriceBadge "plus" (Figma Components 1950:1410) */
const LIGHTNING = "M6.32812 15.6797L6.99609 11.0039H3.65625L9.66797 2.32032H11.0039L10.3359 7.66407H14.3438L7.66406 15.6797H6.32812Z";
const PLUS =
  "M14.6314 8.05779C14.6314 8.05779 14.6238 8.05779 14.6163 8.05779C14.5937 8.05779 14.5787 8.05779 14.5636 8.05779C14.5411 8.05779 14.5185 8.05779 14.4959 8.05779C14.4809 8.05779 14.4583 8.05779 14.4433 8.05779C14.4282 8.05779 14.4132 8.05779 14.3981 8.05779C14.3831 8.05779 14.3605 8.05779 14.3455 8.05779C14.3078 8.05779 14.2702 8.05025 14.2326 8.04271C14.195 8.04271 14.1649 8.02764 14.1273 8.02764C14.0596 8.01256 13.9918 8.00502 13.9166 7.98241C13.879 7.97487 13.8489 7.96733 13.8113 7.9598C13.7812 7.9598 13.7511 7.94472 13.721 7.93718C13.6608 7.92211 13.6082 7.90703 13.548 7.88442C13.4953 7.86935 13.4426 7.85427 13.39 7.83166C13.3373 7.81658 13.2922 7.79397 13.2395 7.77889C13.2169 7.77135 13.1944 7.76382 13.1718 7.74874C13.1267 7.73367 13.0815 7.71105 13.0439 7.69598C11.7273 7.13819 10.6966 6.04522 10.2226 4.68844C10.2151 4.66583 10.2075 4.64321 10.2 4.6206C10.185 4.57537 10.1699 4.52261 10.1549 4.47738C10.1398 4.42462 10.1248 4.37186 10.1097 4.32663C10.0947 4.27387 10.0796 4.21357 10.0721 4.1608C10.0721 4.13065 10.0571 4.1005 10.0495 4.07035C10.0345 4.01005 10.027 3.94975 10.0119 3.88191C10.0119 3.85176 10.0044 3.81407 9.99687 3.78392C9.99687 3.78392 9.99687 3.7613 9.99687 3.75377C9.99687 3.73115 9.99687 3.70854 9.98935 3.67839V3.66331C9.98935 3.66331 9.98182 3.59548 9.9743 3.55779C9.9743 3.5201 9.96677 3.48241 9.95925 3.44472C9.95925 3.42211 9.95925 3.40703 9.95925 3.38442C9.9442 3.16583 9.76364 3 9.54545 3H8.47712C8.25893 3 8.07837 3.16583 8.06332 3.38442C8.06332 3.38442 8.06332 3.42965 8.06332 3.44472C8.06332 3.48241 8.06333 3.5201 8.04828 3.55779C8.04828 3.59548 8.04076 3.62563 8.03323 3.66331C8.03323 3.701 8.0257 3.73115 8.01818 3.76884C8.01818 3.79899 8.01065 3.82161 8.00313 3.85176C8.00313 3.87437 7.99562 3.89698 7.98809 3.9196C7.98809 3.94221 7.98057 3.96482 7.97304 3.98744C7.95799 4.05527 7.94295 4.12311 7.9279 4.19095C7.9279 4.19095 7.91286 4.25879 7.90533 4.29648C7.89781 4.32663 7.89028 4.36432 7.87523 4.39447C7.86771 4.41708 7.86019 4.44723 7.85266 4.46985C7.84514 4.49246 7.83762 4.52261 7.83009 4.54522C7.82257 4.56784 7.81505 4.59045 7.80752 4.61306C7.8 4.63568 7.79248 4.65829 7.78495 4.6809C7.76991 4.72613 7.75486 4.76382 7.73982 4.80904C7.29593 5.97738 6.43824 6.93467 5.34733 7.50754C5.30971 7.52261 5.27962 7.54522 5.242 7.5603C5.20439 7.58291 5.15925 7.59799 5.12164 7.6206C5.09907 7.62814 5.08402 7.63568 5.06145 7.65075C5.02383 7.66583 4.97869 7.68844 4.94107 7.70352C4.89593 7.71859 4.85078 7.7412 4.80564 7.75628C4.78307 7.76382 4.7605 7.77135 4.73793 7.77889C4.66269 7.80904 4.58746 7.83166 4.51222 7.85427C4.48965 7.86181 4.45956 7.86934 4.43699 7.87688C4.4069 7.88442 4.38433 7.89196 4.35423 7.8995C4.32414 7.90703 4.30157 7.91457 4.27148 7.92211C4.21881 7.93718 4.15863 7.95226 4.09844 7.9598C4.03073 7.97487 3.96302 7.98995 3.88778 8.00502C3.85016 8.00502 3.82007 8.0201 3.78245 8.0201C3.74483 8.0201 3.70721 8.03517 3.66959 8.03517C3.66959 8.03517 3.63198 8.03517 3.61693 8.03517C3.60189 8.03517 3.58683 8.03517 3.57178 8.03517C3.55674 8.03517 3.53417 8.03517 3.51912 8.03517C3.49655 8.03517 3.47399 8.03517 3.45142 8.03517C3.43637 8.03517 3.41379 8.03517 3.39875 8.03517C3.39875 8.03517 3.39122 8.03517 3.3837 8.03517C3.16551 8.05025 3 8.23115 3 8.44975V9.5201C3 9.73869 3.16551 9.9196 3.3837 9.93467C3.40627 9.93467 3.42131 9.93467 3.44388 9.93467C3.4815 9.93467 3.51913 9.93467 3.55674 9.94975C3.57179 9.94975 3.59436 9.94975 3.6094 9.94975C3.64702 9.94975 3.68464 9.95728 3.72226 9.96482C3.73731 9.96482 3.75987 9.96482 3.77492 9.97236C3.82759 9.9799 3.88025 9.98743 3.94044 10.0025C3.97806 10.0025 4.01567 10.0176 4.04577 10.0251C4.10596 10.0402 4.15862 10.0477 4.21881 10.0628C4.27899 10.0779 4.33167 10.093 4.39185 10.108C4.41442 10.108 4.44451 10.1231 4.46708 10.1307C4.51975 10.1457 4.56489 10.1608 4.61755 10.1759C4.64012 10.1834 4.6627 10.191 4.68527 10.1985C4.73041 10.2136 4.76803 10.2286 4.81317 10.2437C4.87336 10.2663 4.92602 10.2889 4.98621 10.3116C5.02382 10.3266 5.06145 10.3417 5.09907 10.3643C6.17493 10.8543 7.04766 11.706 7.56678 12.7688C7.58182 12.8065 7.60439 12.8442 7.61944 12.8819C7.64953 12.9422 7.6721 13.0025 7.7022 13.0703C7.70972 13.093 7.71724 13.1156 7.72476 13.1307C7.73981 13.1759 7.76239 13.2211 7.77743 13.2663C7.78496 13.2889 7.79248 13.3116 7.8 13.3342C7.80753 13.3568 7.81505 13.3869 7.82257 13.4095C7.83762 13.4623 7.86019 13.5226 7.87523 13.5754C7.88276 13.6055 7.89028 13.6357 7.8978 13.6658C7.90533 13.696 7.91286 13.7261 7.92038 13.7563C7.92791 13.7864 7.93543 13.8166 7.94295 13.8467C7.95048 13.8844 7.958 13.9146 7.96552 13.9523C7.97305 13.9899 7.98057 14.0276 7.98809 14.0578C7.98809 14.0955 8.00313 14.1256 8.00313 14.1633C8.00313 14.201 8.01818 14.2387 8.01818 14.2764C8.01818 14.3141 8.02571 14.3518 8.03323 14.3894C8.03323 14.4045 8.03323 14.4271 8.03323 14.4422C8.03323 14.4799 8.04076 14.5176 8.04828 14.5553C8.04828 14.5779 8.04828 14.593 8.04828 14.6156C8.06333 14.8342 8.24388 15 8.46207 15H9.53041C9.7486 15 9.92915 14.8342 9.9442 14.6156C9.9442 14.593 9.9442 14.5779 9.9442 14.5553C9.9442 14.5176 9.9442 14.4799 9.95925 14.4422C9.95925 14.4271 9.95925 14.4045 9.95925 14.3894C9.95925 14.3518 9.96678 14.3141 9.9743 14.2764C9.9743 14.2613 9.9743 14.2387 9.98182 14.2236C9.98934 14.1709 9.99687 14.1181 10.0119 14.0578C10.0119 14.0201 10.027 13.9824 10.0345 13.9523C10.0345 13.9221 10.0495 13.892 10.0571 13.8618C10.0571 13.8317 10.0721 13.8015 10.0796 13.7714C10.0947 13.7111 10.1097 13.6583 10.1248 13.598C10.1323 13.5754 10.1398 13.5452 10.1473 13.5151C10.1549 13.4925 10.1624 13.4623 10.1699 13.4397C10.1774 13.4171 10.185 13.3945 10.1925 13.3643C10.2075 13.3191 10.2226 13.2739 10.2451 13.2286C10.2527 13.206 10.2602 13.1834 10.2677 13.1608C10.7868 11.8266 11.8477 10.7714 13.1718 10.2513C13.1944 10.2437 13.2169 10.2362 13.2395 10.2286C13.2846 10.2136 13.3298 10.1985 13.3749 10.1759C13.3975 10.1683 13.4201 10.1608 13.4502 10.1533C13.4727 10.1457 13.5028 10.1382 13.5254 10.1307C13.548 10.1231 13.5781 10.1156 13.6006 10.108C13.6608 10.093 13.7135 10.0779 13.7737 10.0628C13.8038 10.0628 13.8339 10.0477 13.864 10.0402C13.894 10.0402 13.9241 10.0251 13.9542 10.0176C13.9918 10.0176 14.0295 10.0025 14.0596 9.99497C14.1122 9.98744 14.1649 9.97236 14.2251 9.96482C14.2401 9.96482 14.2627 9.96482 14.2777 9.95728C14.3154 9.95728 14.353 9.94975 14.3906 9.94221C14.4056 9.94221 14.4282 9.94221 14.4433 9.94221C14.4809 9.94221 14.5185 9.93467 14.5561 9.92713C14.5787 9.92713 14.5937 9.92713 14.6163 9.92713C14.8345 9.91206 15 9.73115 15 9.51256V8.44221C15 8.22362 14.8345 8.04271 14.6163 8.02764L14.6314 8.05779ZM8.99624 11.5553C8.38684 10.5 7.50658 9.61809 6.45329 9.00754C7.50658 8.39698 8.38684 7.51507 8.99624 6.4598C9.60564 7.51507 10.4859 8.39698 11.5392 9.00754C10.4859 9.61809 9.60564 10.5 8.99624 11.5553Z";
const faNum = (v) => String(v).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]);
const enNum = (v) => Number(String(v).replace(/[۰-۹]/g, (d) => "۰۱۲۳۴۵۶۷۸۹".indexOf(d)).replace(/[^\d.]/g, ""));

/* the sheet starts 16px under the info card and docks at the top after that much scroll:
   276px with the offers row, 212px without it (the card is 64px shorter) */
const DOCK_WITH_OFFERS = 276;
const DOCK_NO_OFFERS = 212;

/* Cover gradient from the logo — same algorithm as the vendor service: the logo on white,
   Gaussian-blurred (σ = 134/390 of the side), sampled on a 5 × 5 grid and stretched;
   the 32 % brown overlay is in CSS. */
function blurSample(d, S, n, sig) {
  const R = Math.ceil(sig * 3), k = [];
  for (let i = -R; i <= R; i++) k.push(Math.exp((-i * i) / (2 * sig * sig)));
  const pts = [...Array(n)].map((_, i) => Math.round((i / (n - 1)) * (S - 1))), out = [];
  for (const y of pts) for (const x of pts) {
    const c = [0, 0, 0]; let ws = 0;
    for (let j = Math.max(-R, -y); j <= Math.min(R, S - 1 - y); j++) {
      const wy = k[j + R];
      for (let i = Math.max(-R, -x); i <= Math.min(R, S - 1 - x); i++) {
        const w = wy * k[i + R], p = ((y + j) * S + x + i) * 4;
        c[0] += d[p] * w; c[1] += d[p + 1] * w; c[2] += d[p + 2] * w; ws += w;
      }
    }
    out.push(c.map((v) => Math.round(v / ws)));
  }
  return out;
}
function coverFrom(img, n = 5) {
  const S = 96, c = document.createElement("canvas");
  c.width = c.height = S;
  const x = c.getContext("2d");
  x.fillStyle = "#fff"; x.fillRect(0, 0, S, S);
  const w = img.naturalWidth, h = img.naturalHeight, m = Math.min(w, h);
  x.drawImage(img, (w - m) / 2, (h - m) / 2, m, m, 0, 0, S, S);
  const cols = blurSample(x.getImageData(0, 0, S, S).data, S, n, (S * 134) / 390);
  const t = document.createElement("canvas"); t.width = t.height = n;
  const tx = t.getContext("2d");
  cols.forEach((v, i) => { tx.fillStyle = `rgb(${v})`; tx.fillRect(i % n, Math.floor(i / n), 1, 1); });
  const z = Math.round((n / (n - 1)) * 1e4) / 100;
  return `url(${t.toDataURL()}) center / ${z}% ${z}% no-repeat`;
}

function Coupon({ c }) {
  return (
    <div className={`vp-slide${c.locked ? " locked" : ""}`}>
      <div className="vp-ic">
        <img className={c.kind === "art" ? "art" : "pic"} src={c.art} alt="" />
        <svg width="19" height="19" viewBox="0 0 19 19" fill="none" aria-hidden="true">
          <circle cx="9.5" cy="9.5" r="8" fill={c.locked ? "#D6D6D6" : "#007F46"} stroke="white" strokeWidth="1.5" />
          {c.locked
            ? <path d={LOCK} fill="#525252" />
            : <path d={TICK} fillRule="evenodd" clipRule="evenodd" fill="white" />}
        </svg>
      </div>
      <div className="vp-ct"><b className="t-prom-xs">{c.title}</b><small className="t-sub-xs">{c.note}</small></div>
    </div>
  );
}

/**
 * VendorPage — store page (the standalone vendor page, ported onto this project's components).
 *  back layer   cover (gradient from the logo + 32 % overlay), logo + name + address, info card
 *               (rating · delivery time · free delivery) with auto-sliding offers 1/3 → 3/3
 *  front layer  header: glass back button; once the sheet docks, a white bar drops in, the
 *               name/address rise in and a search pill appears
 *  sheet        grabber + search (rotating placeholder), then the home page's Carousels:
 *               previous purchases · amazing (+ this store's deals and visual) · nuts · the rest
 *  scroll       magnetic: rests at 0 or docks at 276px; beyond that it scrolls freely
 * Tap the logo to try another one (the cover is rebuilt from it).
 */
export default function VendorPage({ vendor = {}, address, onBack, className = "" }) {
  // «name | area»: the name is the title, the area (location) goes under it
  const [n0, a0] = (vendor.name || "").split("|").map((t) => t.trim());
  const name = vendor.store || n0 || "سوپرمارکت";
  address = address ?? vendor.area ?? a0 ?? "";
  const screenRef = useRef(null);
  const scrollerRef = useRef(null);
  const [docked, setDocked] = useState(false);
  const [logo, setLogo] = useState(vendor.logo);
  const [uploaded, setUploaded] = useState(false);
  const [cover, setCover] = useState(null);
  const nOffers = Math.max(0, Math.min(VENDOR_COUPONS.length, vendor.coupons ?? VENDOR_COUPONS.length));
  const dock = nOffers > 0 ? DOCK_WITH_OFFERS : DOCK_NO_OFFERS;
  const dockRef = useRef(dock);
  dockRef.current = dock;

  // the store changed (another card tapped) → its logo, cover, and back to the top
  useEffect(() => {
    setLogo(vendor.logo); setUploaded(false);
    scrollerRef.current?.scrollTo({ top: 0 });
  }, [vendor.id, vendor.logo]);

  // cover gradient from whichever logo is showing
  useEffect(() => {
    if (!logo) return;
    let off = false;
    const im = new Image();
    im.onload = () => { if (!off) { try { setCover(coverFrom(im)); } catch { /* tainted canvas → fallback colour */ } } };
    im.src = logo;
    return () => { off = true; };
  }, [logo]);

  // only "has the sheet reached the top?" — every motion is CSS
  useEffect(() => {
    const sc = scrollerRef.current;
    if (!sc) return;
    let on = null;
    const upd = () => { const d = sc.scrollTop >= dockRef.current - 2; if (d !== on) { on = d; setDocked(d); } };
    sc.addEventListener("scroll", upd, { passive: true });
    upd();
    return () => sc.removeEventListener("scroll", upd);
  }, []);

  const onLogoFile = (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file || !file.type.startsWith("image/")) return;
    setLogo(URL.createObjectURL(file)); setUploaded(true);
  };

  // sections: the home page's carousels, with this store's rows in front
  const sections = useMemo(() => {
    const D = VENDOR_DATA;
    const A = SECTIONS.find((s) => s.id === "amazing");
    const rest = SECTIONS.filter((s) => s.id !== "amazing");
    return [
      D.prev.length && { key: "prev", title: D.prevTitle, products: D.prev },
      A && { ...A, key: "amazing", products: [...D.amazing, ...A.products], visual: D.visual ? { src: D.visual, alt: "" } : A.visual },
      D.nuts.length && { key: "nuts", title: D.nutsTitle, products: D.nuts },
      ...rest.map((s) => ({ ...s, key: s.id })),
    ].filter(Boolean);
  }, []);

  // info card (Figma VendorInformation): rating · reviews · delivery time · delivery fee
  //  fast delivery (≤ 30 min) → red badge + lightning; Plus → violet «رایگان» + Plus icon;
  //  free → lime «رایگان»; otherwise the fee in toman («۵۵٬۰۰۰ ت»)
  const info = useMemo(() => {
    const fee = vendor.fee ?? VENDOR_INFO.fee;
    const free = fee === "رایگان";
    const eta = vendor.eta ?? VENDOR_INFO.eta;
    return {
      rate: vendor.rate != null ? faNum(vendor.rate) : VENDOR_INFO.rate,
      reviews: vendor.reviews ?? VENDOR_INFO.reviews.replace(/ نظر$/, ""),
      eta,
      fast: enNum(eta) > 0 && enNum(eta) <= 30,
      free,
      plus: free && !!vendor.plus,
      fee: free ? "رایگان" : `${fee} ت`,
    };
  }, [vendor.rate, vendor.reviews, vendor.eta, vendor.fee, vendor.plus]);

  const ticker = [...VENDOR_SEARCH, VENDOR_SEARCH[0]];
  // offers: as many as the store card says (0–3; default 3)
  const slides = VENDOR_COUPONS.slice(0, nOffers);

  return (
    <div className={`vpage ${className}`.trim()}>
      <i className="vp-tint" aria-hidden="true" />
      <ProductModalHost containerRef={screenRef}>
        <div ref={screenRef} className={`vp-screen${docked ? " docked" : ""}`} style={{ "--dock": `${dock}px` }}>
          {/* ---------- back layer: cover, store, info card ---------- */}
          <div className="vp-back">
            <div className="vp-cover" style={cover ? { "--cover-bg": cover } : undefined} aria-hidden="true" />
            <div className="vp-vendor">
              <label className="vp-logo" title="تغییر لوگو">
                <input id="vp-logo-file" type="file" accept="image/*" hidden onChange={onLogoFile} />
                {logo && <img className={uploaded ? "up" : ""} src={logo} alt="" />}
              </label>
              <div className="vp-txt">
                <span className="vp-title">
                  <span className="t-base-md">{name}</span>
                  <svg className="vp-chev" width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <rect width="20" height="20" rx="10" fill="white" fillOpacity="0.12" />
                    <path d={CHEV} fill="white" />
                  </svg>
                </span>
                <span className="t-sub-sm">{address}</span>
              </div>
            </div>
            <section className="vp-info" aria-label="اطلاعات فروشگاه">
              <div className="vp-card">
                <div className="vp-row">
                  <div className="vp-col">
                    <span className="vp-rate">
                      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d={STAR} fillRule="evenodd" clipRule="evenodd" fill="#000" /></svg>
                      <span className="t-base-md">{info.rate}</span>
                    </span>
                    <small className="t-sub-xs">{info.reviews} نظر</small>
                  </div>
                  <i className="vp-vd" />
                  <div className="vp-col">
                    {info.fast
                      ? <span className="t-base-md vp-badge vp-fast">{info.eta}<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d={LIGHTNING} fill="#ED1944" /></svg></span>
                      : <span className="t-base-md">{info.eta}</span>}
                    <small className="t-sub-xs">زمان ارسال</small>
                  </div>
                  <i className="vp-vd" />
                  <div className="vp-col">
                    {info.plus
                      ? <span className="t-base-md vp-badge vp-plus">{info.fee}<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d={PLUS} fill="#9747FF" /></svg></span>
                      : <span className={`t-base-md${info.free ? " vp-free" : ""}`}>{info.fee}</span>}
                    <small className="t-sub-xs">هزینه ارسال</small>
                  </div>
                </div>
                {slides.length > 0 && (
                  <>
                    <span className="vp-hdiv"><i /></span>
                    <div className={`vp-coupon vp-coupon--${slides.length}`} aria-label="پیشنهادها">
                      <div className="vp-cvp">
                        <div className="vp-ctrack">
                          {slides.map((c) => <Coupon key={c.id} c={c} />)}
                          {slides.length > 1 && <div aria-hidden="true" className="vp-slide-clone"><Coupon c={slides[0]} /></div>}
                        </div>
                      </div>
                      {slides.length > 1 && (
                        <div className="vp-indicator" aria-hidden="true">
                          <span className="n">
                            <span className="num">{slides.map((_, i) => <b key={i}>{faNum(i + 1)}</b>)}</span>
                            <i>/</i><b>{faNum(slides.length)}</b>
                          </span>
                          <span className="vp-dots">{slides.map((_, i) => <span key={i} />)}</span>
                        </div>
                      )}
                    </div>
                  </>
                )}
              </div>
            </section>
          </div>

          {/* ---------- front layer: header ---------- */}
          <div className="vp-front">
            <div className="vp-header">
              <button type="button" className="vp-glass vp-backbtn" aria-label="بازگشت" onClick={onBack}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d={ARROW} fill="currentColor" /></svg>
              </button>
              <div className="vp-htitle" aria-hidden="true"><b className="t-base-md">{name}</b><span className="t-sub-sm">{address}</span></div>
              <button type="button" className="vp-glass vp-spill" aria-label="جستجو" tabIndex={docked ? 0 : -1}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d={SEARCH} fill="currentColor" /></svg>
              </button>
            </div>
          </div>

          {/* ---------- the scrolling layer: the sheet rises over the cover ---------- */}
          <div className="vp-scroller" ref={scrollerRef}>
            <div className="vp-pg">
              <i className="vp-snap vp-snap-rest" aria-hidden="true" />
              <i className="vp-snap vp-snap-docked" aria-hidden="true" />
              <label className="vp-logo-hit" htmlFor="vp-logo-file" title="تغییر لوگو" />
              <main className="vp-sheet">
                <div className="vp-searchbar">
                  <div className="vp-grabber" aria-hidden="true" />
                  <div className="vp-search" role="search">
                    <button type="button" className="vp-icon-btn" aria-label="جستجو">
                      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d={SEARCH} fill="#999" /></svg>
                    </button>
                    <label className="vp-ph" htmlFor="vp-q">
                      <span className="t-base-md">جستجوی</span>
                      <span className="vp-ticker t-base-md" aria-hidden="true"><ul>{ticker.map((t, i) => <li key={i}>{t}</li>)}</ul></span>
                    </label>
                    <input id="vp-q" type="search" aria-label="جستجو در این فروشگاه" className="vp-q" />
                    <button type="button" className="vp-icon-btn vp-mic" aria-label="جستجوی صوتی">
                      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d={MIC} fill="#999999" /></svg>
                    </button>
                  </div>
                </div>
                <div className="vp-sections">
                  {sections.map(({ key, id, ...s }) => <Carousel key={key} {...s} />)}
                </div>
              </main>
            </div>
          </div>
        </div>
      </ProductModalHost>
    </div>
  );
}
