/* Бесплатное печатное: генератор листов A4 (диплом, набор агента, раскраски, бланк письма). Собран из js/art.js и js/icons.js. */
/* Печатные листы «Новогодних затей»: диплом, набор агента, раскраски, бланк письма.
   Собрано из генератора листов (istochniki/generator-listov.zip). Рисунки свои, копия js/art.js, чтобы не зависеть от его правок. */
var PZ = (function () {
/* РИСУНКИ. Линия + светлая заливка: одинаково понятны в цвете и в чёрно-белой печати.
   Классы: f светлая заливка, k сплошная тёмная, w белая. */
var ICONS = {
/* места */
table:'<path class="f" d="M5 20h54v8H5z"/><path d="M12 28v28M52 28v28"/><path class="w" d="M22 14h20l-3 6H25z"/><path d="M28 9q3-3 0-6M36 9q3-3 0-6"/>',
chair:'<path class="f" d="M16 5h30v20H16zM12 34h38v7H12z"/><path d="M19 25v9M43 25v9M16 41v17M46 41v17M31 5v20"/>',
sofa:'<path class="f" d="M12 14h40v20H12z"/><path class="w" d="M4 26q8-4 10 6v6h36v-6q2-10 10-6v22H4z"/><path d="M32 14v24M10 48v6M54 48v6"/>',
closet:'<path class="f" d="M10 4h44v52H10z"/><path d="M32 4v52M27 27v7M37 27v7M15 56v5M49 56v5M10 46h44"/>',
tree:'<path class="f" d="M32 6L19 23h7L14 38h8L9 53h46L42 38h8L38 23h7z"/><path d="M28 53v8h8v-8"/><path class="k" d="M32 1l2 4 4 .5-3 3 1 4-4-2-4 2 1-4-3-3 4-.5z"/><circle class="w" cx="28" cy="32" r="3"/><circle class="w" cx="38" cy="45" r="3"/><circle class="w" cx="23" cy="46" r="3"/>',
door:'<path class="f" d="M14 4h36v56H14z"/><path class="w" d="M20 10h24v16H20zM20 36h24v18H20z"/><circle class="k" cx="43" cy="31" r="2.5"/><path d="M6 60h52"/>',
books:'<path class="f" d="M8 12h11v38H8z"/><path class="w" d="M19 18h10v32H19z"/><path class="f" d="M29 8h9v42h-9z"/><path class="w" d="M40 20l9-3 9 30-9 3z"/><path d="M4 51h56M8 20h11M19 26h10M29 16h9"/>',
rug:'<path class="f" d="M14 18h42L48 46H6z"/><path class="w" d="M21 24h25l-5 16H16z"/><path d="M6 46l-2 6M16 46l-2 6M27 46l-2 6M38 46l-2 6M48 46l-2 6"/>',
jacket:'<path class="f" d="M22 12L6 24l5 26 8-3v11h26V47l8 3 5-26-16-12z"/><path class="w" d="M20 13q0-10 12-10t12 10q-4 8-12 8t-12-8z"/><path d="M32 21v37M19 47V30M45 47V30M23 46h5M36 46h5"/>',
cup:'<path class="f" d="M10 20h34v30q0 8-8 8H18q-8 0-8-8z"/><path d="M44 27h5q8 0 8 9t-8 9h-5M20 14q4-5 0-10M32 14q4-5 0-10"/><path class="w" d="M27 46l-7-7q-2-6 3-6 3 0 4 3 1-3 4-3 5 0 3 6z"/>',
backpack:'<path d="M24 12q0-8 8-8t8 8"/><path class="f" d="M14 28q0-17 18-17t18 17v30H14z"/><path class="w" d="M20 38h24v15H20z"/><path d="M14 34H8v18h6M50 34h6v18h-6M20 43h24M24 25h16"/>',
fridge:'<path class="f" d="M15 3h34v55H15z"/><path d="M15 23h34M21 10v7M21 30v11M19 58v3M45 58v3"/><path d="M38 33v12M33 36l10 6M43 36l-10 6"/>',
mirror:'<ellipse class="f" cx="32" cy="27" rx="20" ry="24"/><ellipse class="w" cx="32" cy="27" rx="14" ry="18"/><path d="M25 27l9-10M28 34l11-13M32 51v9M20 60h24"/>',
boot:'<path class="f" d="M16 6h20v24q4 8 16 9 6 2 6 11H16z"/><path class="k" d="M13 50h46v7H13z"/><path d="M28 14h8M28 21h8M30 28h8M16 12h8"/>',
pillow:'<path class="f" d="M8 16q24 6 48 0 5-1 4 4-4 13 0 26 1 5-4 4-24-6-48 0-5 1-4-4 4-13 0-26-1-5 4-4z"/><path d="M16 25q4 3 4 8M48 41q-4-3-4-8"/><path d="M28 29h8l-8 9h8"/>',
bed:'<path d="M5 12v46M59 30v28"/><path class="f" d="M5 34h54v16H5z"/><path class="w" d="M9 24h16v10H9z"/><path class="w" d="M25 34q0-9 10-9h14q10 0 10 9z"/>',
toys:'<path class="w" d="M14 30V16h13v14"/><circle class="f" cx="42" cy="20" r="10"/><path d="M33 16q9 6 18 0M42 10v20"/><path class="f" d="M6 30h52l-4 28H10z"/><path d="M24 42h16"/><path d="M18 20l5 6M23 20l-5 6"/>',
suitcase:'<path d="M24 20V4h16v16"/><path class="f" d="M12 18h40v38H12z"/><path d="M22 18v38M42 18v38"/><circle class="k" cx="20" cy="59" r="3"/><circle class="k" cx="44" cy="59" r="3"/>',
plaid:'<path class="f" d="M8 20q24-8 48 0v26q-24 8-48 0z"/><path class="w" d="M8 33q24 8 48 0v13q-24 8-48 0z"/><path d="M20 17v33M44 17v33M12 48v7M20 50v7M28 51v7M36 51v7M44 50v7M52 48v7"/>',
hat:'<circle class="w" cx="32" cy="10" r="7"/><path class="f" d="M10 42Q10 16 32 16t22 26z"/><path class="w" d="M6 40h52v14H6z"/><path d="M16 40v14M26 40v14M38 40v14M48 40v14M18 32l7-6 7 6 7-6 7 6"/>',
/* картинки для букв */
arbuz:'<path class="f" d="M4 22h56q-3 32-28 32T4 22z"/><path class="w" d="M11 22h42q-3 24-21 24T11 22z"/><path class="k" d="M22 28l3 5h-4zM32 32l3 5h-5zM42 28l2 5h-5z"/>',
banan:'<path class="f" d="M46 5q4 1 3 6 12 24-8 40-14 10-32 2-4-4 1-7 18 2 26-12 6-10 5-23 1-6 5-6z"/><path d="M44 14q4 22-14 34"/>',
vedro:'<path d="M12 22q0-18 20-18t20 18"/><path class="f" d="M10 22h44l-6 36H16z"/><ellipse class="w" cx="32" cy="22" rx="22" ry="5"/><path d="M14 40h36"/>',
grib:'<path class="w" d="M24 32q2 14-4 26h24q-6-12-4-26z"/><path class="f" d="M4 34Q6 6 32 6t28 28q-14 4-28 4T4 34z"/><circle class="w" cx="20" cy="24" r="4"/><circle class="w" cx="36" cy="16" r="4"/><circle class="w" cx="46" cy="27" r="3"/>',
dom:'<path class="w" d="M12 28h40v30H12z"/><path class="f" d="M4 30L32 6l28 24z"/><path class="f" d="M18 38h11v10H18z"/><path d="M36 58V38h10v20M45 17V8h6v14"/>',
yozh:'<path class="f" d="M46 46Q52 20 30 16l-2-7-5 7-8-4 1 8-9 1 4 7-7 5 7 3-4 7z"/><path class="w" d="M44 26q12 6 16 18-2 4-10 4H40q-4-12 4-22z"/><circle class="k" cx="49" cy="36" r="2"/><circle class="k" cx="59" cy="43" r="3"/><path d="M16 48v6M42 48v6M20 26l4 5M30 24l2 6M20 38l5 2M8 48h42"/>',
zhuk:'<path d="M14 30L5 24M12 42H3M16 52l-9 7M50 30l9-6M52 42h9M48 52l9 7M27 12Q16 12 20 2M37 12Q48 12 44 2"/><ellipse class="f" cx="32" cy="42" rx="18" ry="19"/><path class="k" d="M19 27q2-17 13-17t13 17q-13 5-26 0z"/><path d="M32 29v32"/>',
zont:'<path class="f" d="M4 32Q6 8 32 8t28 24q-5-5-9 0-5-5-10 0-4-5-9 0-5-5-9 0-5-5-10 0-4-5-9 0z"/><path d="M32 3v5M32 32v20q0 8 7 8t7-7"/><path d="M23 32q0-16 9-24 9 8 9 24"/>',
igla:'<path d="M10 56L46 14"/><path class="w" d="M44 18q2-10 12-12 0 10-9 15z"/><path d="M52 10q10 10-2 18t-14 12 4 12 14 6" stroke-dasharray="4 5"/>',
klyuch:'<circle class="f" cx="18" cy="20" r="14"/><circle class="w" cx="18" cy="20" r="5"/><path d="M28 30l28 28M44 46l8-8M50 52l7-7" stroke-width="5"/>',
lozhka:'<ellipse class="f" cx="20" cy="18" rx="12" ry="15" transform="rotate(-40 20 18)"/><path d="M29 29l28 28" stroke-width="6"/><path d="M14 16q2-5 7-6"/>',
myach:'<circle class="w" cx="32" cy="32" r="27"/><path class="k" d="M32 21l11 8-4 13H25l-4-13z"/><path d="M32 21V6M43 29l14-6M39 42l9 12M25 42l-9 12M21 29L7 23"/>',
nozhnicy:'<circle class="f" cx="16" cy="50" r="9"/><circle class="f" cx="48" cy="50" r="9"/><path d="M21 42L46 4M43 42L18 4" stroke-width="5"/><circle class="w" cx="32" cy="26" r="2"/>',
ochki:'<circle class="f" cx="17" cy="36" r="13"/><circle class="f" cx="47" cy="36" r="13"/><path d="M30 34q2-4 4 0M4 34L9 16M60 34l-5-18M11 36l6-6M41 36l6-6"/>',
pingvin:'<path class="k" d="M14 56V26Q14 4 32 4t18 22v30z"/><path class="w" d="M20 54V32q0-14 12-12 12-2 12 12v22q-12 6-24 0z"/><circle class="w" cx="26" cy="16" r="3.5"/><circle class="w" cx="38" cy="16" r="3.5"/><path class="f" d="M27 22h10l-5 7zM16 60q4-7 12 0zM36 60q8-7 12 0z"/><path d="M14 30L6 44M50 30l8 14" stroke-width="5"/>',
ryba:'<path class="f" d="M4 32Q18 12 42 28l16-12q-4 16 0 32L42 36Q18 52 4 32z"/><path class="f" d="M20 20l6-9 9 12"/><circle class="k" cx="14" cy="29" r="2.5"/><path d="M22 24q6 8 0 17M30 28q3 4 0 9"/>',
snegovik:'<circle class="w" cx="32" cy="46" r="15"/><circle class="w" cx="32" cy="23" r="10"/><path class="k" d="M24 14h16V4H24zM20 13h24v3H20z"/><circle class="k" cx="28" cy="22" r="1.5"/><circle class="k" cx="36" cy="22" r="1.5"/><path d="M32 27l8 2" stroke-width="2.5"/><circle class="k" cx="32" cy="42" r="2"/><circle class="k" cx="32" cy="50" r="2"/><path d="M18 42L6 32M46 42l12-10M8 38l3-2M56 38l-3-2"/>',
tort:'<path class="f" d="M8 30h48v24H8z"/><path class="w" d="M8 30q0-6 6-6h36q6 0 6 6v5q-4 6-8 0-4 6-8 0-4 6-8 0-4 6-8 0-4 6-8 0-4 6-8 0z"/><path d="M4 56h56M20 24V14M32 24V14M44 24V14M20 9V6M32 9V6M44 9V6"/>',
ulitka:'<path class="w" d="M6 54q-2-6 6-7 6-10 2-23 8-4 10 4 2 10 6 19h24q6 3 6 7z"/><circle class="f" cx="40" cy="32" r="17"/><path d="M40 33q5-1 4-6t-8-3-6 10 10 9 13-10M15 24L9 12M20 22l1-12"/><circle class="k" cx="9" cy="10" r="2"/><circle class="k" cx="21" cy="8" r="2"/><circle class="k" cx="18" cy="30" r="1.5"/>',
flag:'<path d="M12 4v57" stroke-width="5"/><path class="f" d="M14 8q12-6 22 0t22 0v26q-12 6-22 0t-22 0z"/>',
chasy:'<circle class="f" cx="32" cy="32" r="27"/><circle class="w" cx="32" cy="32" r="20"/><path d="M32 18v14l10 6M32 13v2M32 49v2M13 32h2M49 32h2" />',
shar:'<ellipse class="f" cx="32" cy="23" rx="18" ry="20"/><path class="k" d="M28 47l4-5 4 5z"/><path d="M32 47q-8 6 0 10t-2 6M24 14q-4 4-3 9"/>',
/* интересы */
dino:'<path class="f" d="M4 50q12 2 14-14 2-12 16-12V12q0-8 10-8h8q8 0 8 8v5H46v4h8v4h-8q2 12-4 20v12h-8V46h-8v11h-8V47Q14 54 4 50z"/><circle class="k" cx="46" cy="10" r="2"/><path d="M44 32l7 2M20 30l-4-4M27 25l-3-5M33 18l-5-3"/>',
rocket:'<path class="f" d="M22 38L10 50l12-2zM42 38l12 12-12-2z"/><path class="w" d="M32 3q14 14 11 35l-3 9H24l-3-9Q18 17 32 3z"/><circle class="f" cx="32" cy="23" r="6"/><path d="M27 53v5M32 53v8M37 53v5"/>',
car:'<path class="f" d="M4 44V32l10-3 7-13h22l8 13 9 3v12z"/><path class="w" d="M20 28l5-8h6v8zM35 20h5l5 8H35z"/><circle class="w" cx="17" cy="45" r="7"/><circle class="w" cx="47" cy="45" r="7"/><circle class="k" cx="17" cy="45" r="2"/><circle class="k" cx="47" cy="45" r="2"/>',
paw:'<path class="k" d="M32 30q10 0 15 14 3 12-7 12-4 0-8-2-4 2-8 2-10 0-7-12 5-14 15-14z"/><ellipse class="k" cx="11" cy="28" rx="5" ry="7"/><ellipse class="k" cx="24" cy="15" rx="5" ry="8"/><ellipse class="k" cx="40" cy="15" rx="5" ry="8"/><ellipse class="k" cx="53" cy="28" rx="5" ry="7"/>',
brush:'<path d="M58 6L30 34" stroke-width="6"/><path class="w" d="M24 30l10 10-6 5-9-9z"/><path class="f" d="M19 36l9 9q-4 14-22 13 6-4 5-11 1-8 8-11z"/>',
robot:'<path d="M32 12V5M14 44v-8M50 44v-8"/><circle class="k" cx="32" cy="4" r="3"/><path class="f" d="M14 12h36v20H14z"/><path class="w" d="M18 34h28v18H18z"/><circle class="k" cx="25" cy="21" r="3"/><circle class="k" cx="39" cy="21" r="3"/><path d="M26 27h12M24 52v8M40 52v8M26 43h12M18 38l-9 7M46 38l9 7"/>',
wand:'<path d="M8 58l28-30" stroke-width="5"/><path class="f" d="M42 4l5 10 11 2-8 8 2 11-10-5-10 5 2-11-8-8 11-2z"/><path d="M12 18v8M8 22h8M54 44v8M50 48h8"/>',
brick:'<path class="f" d="M6 24h52v28H6z"/><path class="w" d="M11 14h10v10H11zM27 14h10v10H27zM43 14h10v10H43z"/><path d="M6 40h52"/>',
note:'<path class="k" d="M22 12l32-7v9l-32 7z"/><path d="M22 14v36M54 8v34"/><ellipse class="f" cx="15" cy="51" rx="8" ry="6"/><ellipse class="f" cx="47" cy="43" rx="8" ry="6"/>',
flake:'<path d="M32 4v56M8 18l48 28M56 18L8 46M26 8l6 7 6-7M26 56l6-7 6 7M8 27l9-4-2-9M56 37l-9 4 2 9M56 27l-9-4 2-9M8 37l9 4-2 9"/>',
/* значки шифра */
star:'<path class="k" d="M32 5l8 17 19 3-14 13 4 19-17-9-17 9 4-19L5 25l19-3z"/>', circle:'<circle class="w" cx="32" cy="32" r="23" stroke-width="5"/>',
tri:'<path class="w" d="M32 9l26 45H6z" stroke-width="5"/>', square:'<path class="w" d="M10 10h44v44H10z" stroke-width="5"/>',
heart:'<path class="k" d="M32 56Q6 38 6 22 6 9 18 9q9 0 14 9 5-9 14-9 12 0 12 13 0 16-26 34z"/>', moon:'<path class="k" d="M42 6Q16 8 16 32t26 26Q6 64 6 32T42 6z"/>',
drop:'<path class="f" d="M32 5q20 24 20 36 0 18-20 18T12 41Q12 29 32 5z"/>', plus:'<path class="k" d="M24 8h16v16h16v16H40v16H24V40H8V24h16z"/>',
diamond:'<path class="f" d="M32 4l22 28-22 28L10 32z"/><path d="M10 32h44"/>', bell:'<path class="f" d="M8 48q8-4 8-20 0-18 16-18t16 18q0 16 8 20z"/><circle class="k" cx="32" cy="55" r="4"/><path d="M32 10V5"/>',
/* служебное */
bird:'<path class="w" d="M44 40l18 10-5 5-16-5z"/><circle class="r" cx="31" cy="38" r="19"/><path class="w" d="M36 26q16 2 22 18-18 4-22-18z"/><path class="k" d="M12 32Q10 14 26 13q16 0 18 14-18-4-32 5z"/><path class="k" d="M12 26l-9 5 9 4z"/><circle class="w" cx="21" cy="23" r="3"/><path class="w" d="M14 15q11-8 27 0M18 12Q20 3 28 3t10 9q-10-4-20 0z"/><path d="M27 57v5M35 57v5M22 62h18"/>',
mail:'<path class="w" d="M5 14h54v38H5z"/><path d="M5 14l27 22 27-22"/>',
gift:'<path class="f" d="M6 18h52v12H6z"/><path class="w" d="M10 30h44v28H10z"/><path d="M32 18v40M32 18Q14 18 18 8t14 10Q42-2 46 8T32 18"/>',
step:'<path class="k" d="M22 8q9-4 12 8t-3 22q-8 3-13-3Q12 14 22 8zM20 42q7 3 12 0 3 12-5 13-8 0-7-13z"/>',
check:'<path d="M10 34l14 14 30-34" stroke-width="8"/>'
};
function icon(id, cls) { return '<svg class="ic ' + (cls || '') + '" viewBox="0 0 64 64" aria-hidden="true">' + (ICONS[id] || '') + '</svg>'; }

/* СЦЕНЫ ДЛЯ ПЕЧАТИ. Рисунок линией, мало чернил, снег = белая бумага.
   Нельзя рисовать: места тайников (ёлка, дверь, кружка…), снеговиков (их считают), значки шифра (звезда, луна, колокольчик…).
   История: белый медведь ушёл с варежкой, в которой лежит записка Деда Мороза. К восьмой карточке его догнали. */
var ART = (function () {
  function at(x, y, s, g, flip) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + (flip ? -s : s) + ' ' + s + ')">' + g + '</g>'; }
  var mitten = '<path class="r" d="M4 26Q-2 2 14 2q12 0 13 14 4-6 9-2 4 5-9 14v4H5z"/><path class="w" d="M3 27h27v9H3z"/><path d="M11 12l7 7M18 12l-7 7" stroke-width="2"/>';
  var scarf = '<path class="r" d="M24 52q26 14 52 0l3 9q-29 16-58 0z"/><path class="r" d="M64 60l13-3 5 25-13 3z"/><path d="M70 79l1 7M76 78l2 7" stroke-width="2"/>';
  function bear(face) {
    return '<ellipse class="w" cx="50" cy="84" rx="37" ry="33"/><ellipse class="w" cx="25" cy="112" rx="15" ry="9"/><ellipse class="w" cx="75" cy="112" rx="15" ry="9"/><circle class="w" cx="26" cy="13" r="10"/><circle class="w" cx="74" cy="13" r="10"/><circle class="f" cx="26" cy="14" r="4"/><circle class="f" cx="74" cy="14" r="4"/><ellipse class="w" cx="50" cy="32" rx="33" ry="27"/>' +
      (face === 'yawn' ? '<path d="M30 25q5 4 10 0M60 25q5 4 10 0"/><ellipse class="k" cx="50" cy="32" rx="5" ry="3.5"/><ellipse class="f" cx="50" cy="46" rx="10" ry="9"/>' :
        '<circle class="k" cx="37" cy="27" r="2.6"/><circle class="k" cx="63" cy="27" r="2.6"/><ellipse class="w" cx="50" cy="42" rx="14" ry="10"/><ellipse class="k" cx="50" cy="37" rx="6" ry="4"/><path d="M50 41v4q-4 4-8 1M50 45q4 4 8 1"/>') + scarf;
  }
  var bearBack = '<ellipse class="w" cx="24" cy="112" rx="14" ry="9"/><ellipse class="w" cx="74" cy="106" rx="14" ry="9"/><path class="w" d="M16 66Q0 74-2 92q8 8 15-2l8-14z"/><circle class="w" cx="28" cy="12" r="10"/><circle class="w" cx="72" cy="12" r="10"/><ellipse class="w" cx="50" cy="32" rx="31" ry="27"/><ellipse class="w" cx="50" cy="82" rx="38" ry="34"/><circle class="w" cx="50" cy="104" r="8"/><path class="r" d="M20 52q30 12 60 0l2 9q-32 13-64 0z"/><path class="w" d="M82 66q16-2 20-20l-11-6q-4 12-14 15z"/>' + at(88, 8, 1, mitten);
  var bearSleep = '<path class="w" d="M20 74Q14 22 76 20q62 0 66 54z"/><circle class="w" cx="18" cy="26" r="9"/><circle class="w" cx="52" cy="20" r="9"/><ellipse class="w" cx="34" cy="48" rx="31" ry="25"/><path d="M14 44q5 5 10 0M38 44q5 5 10 0"/><ellipse class="k" cx="30" cy="54" rx="6" ry="4"/><path d="M30 58q0 5 7 4"/><path class="r" d="M62 36q8 16 0 34l10 2q9-20 0-40z"/><path class="w" d="M88 74q-4-18 12-18 14 0 16 18z"/>' + at(62, 48, .9, mitten);
  var deer = '<path d="M30 78l-4 34M42 80v32M70 80l2 32M82 76l6 36" stroke-width="5"/><path class="w" d="M22 64q-2-20 22-20h26q10-2 12-24l18 4q4 44-18 58-20 8-46 2-12-4-14-20z"/><path class="r" d="M80 38l22 5-2 11-22-5z"/><path d="M24 54l-9-5"/><path d="M88 14Q76 4 80-12M80-2l-11-5M98 12q12-8 10-24M107 0l11-4"/><path class="w" d="M86 12q14-6 24 4l14 8q4 10-8 12-22 4-30-8-4-8 0-16z"/><path class="f" d="M86 16q-12-6-15 2 4 8 14 5z"/><circle class="k" cx="103" cy="20" r="2.4"/><circle class="k" cx="122" cy="27" r="5"/>';
  var horns = '<path d="M30 50Q10 34 16 4M14 22L0 14M20 36L6 34M50 50Q70 34 64 4M66 22l14-8M60 36l14-2" stroke-width="5"/><path class="r" d="M72 42q20-10 38 2t34-4l4 11q-20 14-38 4t-36 2z"/>';
  var sleigh = '<path d="M0 82q4 14 24 14h118q26 0 26-18M34 82v14M118 82v14" stroke-width="4"/><path class="r" d="M6 16q10 34 52 32h50q20 0 24-28 16 2 16 18 0 44-38 44H44Q6 82 6 16z"/><path d="M22 46q14 20 40 20h56q14-2 18-18"/><path class="w" d="M10 12q-12-2-9 8 9 4 12-2z"/>';
  var robot = '<path d="M40 16V5"/><circle class="w" cx="40" cy="4" r="4"/><path class="w" d="M14 16h52v30H14zM20 50h40v34H20z"/><circle class="k" cx="30" cy="29" r="4"/><circle class="k" cx="50" cy="29" r="4"/><path d="M30 39h20M30 84v14M50 84v14M22 98h14M44 98h14M20 58L4 70M60 58l18-12"/><path class="r" d="M12 60q30 14 56-2l2 9q-28 16-58 2zM22 80q22-4 40-14l3 8q-20 12-42 14z"/><path class="r" d="M78 46q-4-18 12-18 10 8-6 18 20-2 18 10-12 8-20-6z"/><path d="M70 64q24 10 40-4t30 6-6 18"/>';
  var moroz = '<path class="r" d="M38 86L10 226h140L122 86z"/><path class="w" d="M8 214h144v18H8zM72 110h16v106H72z"/><path class="r" d="M40 96L8 150l18 14 24-40zM120 96l30 46-18 18-24-38z"/><path class="w" d="M4 146l24 18-7 11-24-18zM152 138l-24 20 8 11 23-20z"/><path class="r" d="M44 44Q46 6 80 4q34 2 36 40z"/><path class="w" d="M38 40h84v16H38z"/><circle class="w" cx="80" cy="4" r="8"/><path class="w" d="M46 56h68v20H46z"/><circle class="k" cx="67" cy="66" r="3"/><circle class="k" cx="93" cy="66" r="3"/><path class="w" d="M44 62q-10 40 8 66 14 22 28 34 14-12 28-34 18-26 8-66-10 16-24 14-12-6-24 0-14 2-24-14z"/><circle class="r" cx="80" cy="76" r="6"/><path d="M68 94q12 10 24 0M62 110q4 18 12 28M98 110q-4 18-12 28"/><path d="M162 96v134" stroke-width="6"/><path d="M162 66v30M148 73l28 16M176 73l-28 16"/>';
  var paw = '<path class="w" d="M14 14q8 0 10 9t-10 8-10-8 10-9z"/><circle class="w" cx="3" cy="13" r="3"/><circle class="w" cx="10" cy="7" r="3"/><circle class="w" cx="18" cy="7" r="3"/><circle class="w" cx="25" cy="13" r="3"/>';
  var sheet = '<path class="w" d="M0 4l26-4 5 32-26 4z"/><path d="M6 11l15-2M8 18l15-2M9 25l10-2" stroke-width="2"/>';
  function bird() { return '<g transform="translate(64 0) scale(-1 1)">' + ICONS.bird + '</g>'; }   // клювом вправо: к реплике и к сцене
  function hill(d) { return '<path class="w" d="' + (d || 'M-700 100Q-400 80-210 104T0 106Q110 84 230 100t220-4 200 8 300-6 400 4v70H-700z') + '"/>'; }
  function trail(n, x, y, dx) { var o = ''; for (var i = 0; i < n; i++) o += at(x + i * dx, y + (i % 2) * 11, .62, paw); return o; }
  var flying = at(250, 34, 1, sheet) + at(316, 8, .9, sheet) + at(380, 46, 1.1, sheet) + at(452, 14, .8, sheet) + '<path d="M216 56q16-8 26 0M222 70q22-6 40 2M300 62q22 10 44 0M420 70q20 8 38 0" stroke-width="2"/>';
  var scenes = {
    1: hill() + at(120, 22, 1.25, bird()) + flying,
    2: hill('M-700 104Q-300 90 0 100 120 92 260 102t390-8 700 6v70H-700z') + trail(9, 120, 100, 42) + at(530, 4, .86, bearBack),
    3: hill() + at(400, 2, .88, bear('yawn')) + at(150, 40, 1, bird()),
    4: hill() + at(130, 14, .8, deer) + at(520, 14, .8, deer, true) + '<path d="M300 22v16M325 14v20M350 22v16M286 44l12 8M364 44l-12 8" stroke-width="4"/>',
    5: '<path d="M60 30q60-24 110 0t80-10M420 24q50 22 90-2t90 8M380 54q40 14 70 0" stroke-width="2"/>' + at(260, 42, 1, horns) + hill('M-700 100Q-300 90 0 108q120-18 230-14 30-16 70-8 40-10 80 8 130-6 270 12 300-16 700 0v70H-700z'),
    6: hill() + at(330, 12, .95, sleigh) + at(130, 8, .88, deer) + '<path d="M238 60q50 20 96 6" stroke-width="2"/>',
    7: hill() + at(380, 4, 1, robot) + at(160, 36, 1.05, bird()),
    8: hill('M-700 104Q-300 90 0 100 160 90 320 98t330 0 700 4v70H-700z') + at(400, 18, 1.12, bearSleep) + at(150, 34, 1.05, bird()) + '<text x="372" y="26">хр-р-р</text>'
  };
  function svg(w, h, g, cls) { return '<svg class="art-s ' + (cls || '') + '" viewBox="0 0 ' + w + ' ' + h + '" aria-hidden="true">' + g + '</svg>'; }
  function needles(x1, y1, x2, y2, n) { var o = '', dx = (x2 - x1) / n, dy = (y2 - y1) / n, l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l; for (var i = 0; i <= n; i++) { var x = x1 + dx * i, y = y1 + dy * i; [1, -1].forEach(function (s) { o += 'M' + x.toFixed(1) + ' ' + y.toFixed(1) + 'l' + (ux * 9 - uy * 13 * s).toFixed(1) + ' ' + (uy * 9 + ux * 13 * s).toFixed(1); }); } return '<path class="g" stroke-width="2.6" d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + o + '"/>'; }
  function ball(x, y, r, k) { return '<path d="M' + x + ' ' + (y - r - 6) + 'v6"/><circle class="' + ['r', 'y', 'f'][k % 3] + '" cx="' + x + '" cy="' + y + '" r="' + r + '"/>' + (k % 2 ? '<path d="M' + (x - r) + ' ' + y + 'q' + r + ' 8 ' + 2 * r + ' 0"/>' : '<path d="M' + (x - r * .6) + ' ' + (y - 3) + 'l' + r * 1.2 + ' 6" stroke-width="2"/>'); }
  function garland(w, h, n) { // еловая рамка с шарами, только для диплома
    var m = 24, o = needles(m, m, w - m, m, Math.round(w / 13)) + needles(w - m, m, w - m, h - m, Math.round(h / 13)) + needles(w - m, h - m, m, h - m, Math.round(w / 13)) + needles(m, h - m, m, m, Math.round(h / 13)), k = 0, i;
    for (i = 0; i < n; i++) o += ball(60 + (w - 120) * i / (n - 1), m + 16, 11, k++);
    var v = Math.max(2, Math.round(h / w * n) - 1);
    for (i = 1; i <= v; i++) { o += ball(m + 2, m + 20 + (h - 100) * i / v, 11, k++) + ball(w - m - 2, m + 20 + (h - 100) * i / v, 11, k++); }
    return svg(w, h, o, 'garland');
  }
  return {
    parts: {at: at, bear: bear, bearBack: bearBack, bearSleep: bearSleep, deer: deer, horns: horns, sleigh: sleigh, robot: robot, moroz: moroz, paw: paw, mitten: mitten, scarf: scarf, bird: bird, hill: hill, ball: ball, needles: needles, sheet: sheet},
    scene: function (n, extra) { return svg(650, 126, extra ? hill() + at(390, 10, 1.45, extra) + at(170, 26, 1.2, bird()) : scenes[n], 'scene-s'); },
    walk: function () { return svg(300, 126, '<path d="M0 116Q130 100 300 112"/>' + trail(4, 24, 96, 38) + at(190, 2, .86, bearBack)); },
    party: function () { return svg(620, 246, '<path d="M0 238Q160 226 310 236t310 0"/>' + at(232, 4, 1, moroz) + at(90, 118, 1, bear()) + at(8, 160, 1.15, bird()) + at(590, 118, 1.02, deer, true) + at(400, 138, 1, robot), 'party'); },
    small: function (n) { var g = {1: at(6, 8, 1.2, ICONS.bird), 0: at(8, 6, .62, bear())}; return svg(80, 88, g[n % 2]); },
    bird: function () { return svg(64, 66, bird()); },
    stampMail: function () {
      var p = '', i; for (i = 0; i < 8; i++) p += '<circle class="w" cx="' + (6 + i * 12) + '" cy="4" r="4" stroke-width="1.6"/><circle class="w" cx="' + (6 + i * 12) + '" cy="112" r="4" stroke-width="1.6"/>';
      return svg(190, 130, '<path class="w" d="M4 4h88v108H4z" stroke-width="2"/>' + p + '<path class="f" d="M12 14h72v88H12z" stroke-width="2"/>' + at(18, 26, .94, bird()) + '<text x="48" y="99" text-anchor="middle" class="st">1 шишка</text><circle cx="126" cy="66" r="48" stroke-width="2.4" /><circle cx="126" cy="66" r="31" stroke-width="1.8"/><path id="arcp" d="M88 66a38 38 0 0 1 76 0" stroke="none"/><text class="st" x="126" y="32" text-anchor="middle">тайная</text><text class="st" x="126" y="109" text-anchor="middle">почта</text><text class="st b" x="126" y="64" text-anchor="middle">31</text><text class="st" x="126" y="80" text-anchor="middle">декабря</text><path d="M170 46q8-6 16 0M173 60q7-6 14 0M173 74q7-6 14 0" stroke-width="2"/>', 'mail');
    },
    foot: function () { return svg(40, 34, '<path d="M20 30V8M20 18L6 6M20 18L34 6M20 30l-5 3" stroke-width="3"/>', 'birdfoot'); },
    cap: function () { // снежная шапка с сосульками
      var d = 'M0 0H700V13', x = 700; var h = [10, 15, 9, 24, 11, 14, 9, 13, 20, 10, 14, 9, 12, 26]; h.forEach(function (v) { x -= 50; d += 'Q' + (x + 25) + ' ' + (v + 14) + ' ' + x + ' ' + (v > 18 ? 14 : 11); }); return svg(700, 34, '<path class="w" d="' + d + 'Z"/>', 'cap').replace('viewBox', 'preserveAspectRatio="none" viewBox');
    },
    mitten: function () { return svg(40, 38, mitten); }, garland: garland,
    medal: function () { return svg(130, 170, '<path class="r" d="M42 96L22 166l24-10 14 12 12-64zM88 96l20 70-24-10-14 12-12-64z"/><circle class="w" cx="65" cy="62" r="56"/><circle cx="65" cy="62" r="47" stroke-width="2"/>' + at(30, 27, 1.1, ICONS.flake)); }
  };
})();

var A = ART.parts;

const at = (x, y, s, g, flip) => A.at(x, y, s, g, flip);
const rot = (x, y, deg, g) => `<g transform="rotate(${deg} ${x} ${y})">${g}</g>`;
const svg = (w, h, g, cls, style) => `<svg class="art-s ${cls || ''}" viewBox="0 0 ${w} ${h}" ${style ? `style="${style}"` : ''} aria-hidden="true">${g}</svg>`;
const bird = () => A.bird();
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

/* --- свои рисунки, той же линией --- */
function snowflake(x, y, r, sw) {
  let d = '';
  for (let i = 0; i < 6; i++) {
    const a = i * Math.PI / 3, c = Math.cos(a), s = Math.sin(a);
    const ex = x + c * r, ey = y + s * r, mx = x + c * r * .55, my = y + s * r * .55, b = r * .32;
    d += `M${x} ${y}L${ex.toFixed(1)} ${ey.toFixed(1)}`;
    [1, -1].forEach(k => { const a2 = a + k * .75; d += `M${mx.toFixed(1)} ${my.toFixed(1)}l${(Math.cos(a2) * b).toFixed(1)} ${(Math.sin(a2) * b).toFixed(1)}`; });
  }
  return `<path d="${d}" stroke-width="${sw || 2}"/>`;
}
function star(x, y, r, cls) {
  let d = '';
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; d += (i ? 'L' : 'M') + (x + Math.cos(a) * rr).toFixed(1) + ' ' + (y + Math.sin(a) * rr).toFixed(1); }
  return `<path class="${cls || 'w'}" d="${d}z"/>`;
}
function heart(x, y, r, cls) { return `<path class="${cls || 'w'}" d="M${x} ${y + r * .9}C${x - r * 1.6} ${y - r * .1} ${x - r * .9} ${y - r * 1.3} ${x} ${y - r * .45}C${x + r * .9} ${y - r * 1.3} ${x + r * 1.6} ${y - r * .1} ${x} ${y + r * .9}z"/>`; }
function gift(x, y, w, h, k) { // коробка с лентой, k меняет узор
  const pat = [
    '',
    `<path d="M${x + 6} ${y + h * .3}l${w * .25} ${h * .4}M${x + w - 8} ${y + h * .3}l${-w * .22} ${h * .45}" stroke-width="2"/>`,
    `<circle cx="${x + w * .25}" cy="${y + h * .35}" r="2.5" class="k"/><circle cx="${x + w * .75}" cy="${y + h * .7}" r="2.5" class="k"/><circle cx="${x + w * .25}" cy="${y + h * .75}" r="2.5" class="k"/><circle cx="${x + w * .75}" cy="${y + h * .3}" r="2.5" class="k"/>`
  ][k % 3];
  return `<path class="w" d="M${x} ${y}h${w}v${h}h${-w}z"/>${pat}<path class="w" d="M${x + w / 2 - 5} ${y}h10v${h}h-10z"/><path d="M${x + w / 2} ${y}q-14 -16 -18 -4q4 6 18 4q14 -16 18 -4q-4 6 -18 4" class="w"/>`;
}
function envelope(x, y, w, h, deg) {
  return rot(x + w / 2, y + h / 2, deg || 0, `<path class="w" d="M${x} ${y}h${w}v${h}h${-w}z"/><path d="M${x} ${y}l${w / 2} ${h * .55}l${w / 2} ${-h * .55}" stroke-width="2"/>`);
}
function bucket(x, y, s) { return at(x, y, s, '<path class="w" d="M6 0h48l-6 44H12z"/><path d="M8 14h44" stroke-width="2"/><path d="M4 0q26-16 52 0" stroke-width="2"/>'); }
/* медвежонок спереди с поднятой лапой в варежке */
function bearWave() { return A.bear() + '<path class="w" d="M22 60Q4 74 7 98q5 9 14 3 0-17 10-30z"/><path class="w" d="M76 66q16-20 20-44q8-4 12 2q-2 30-22 54z"/>' + at(88, -6, .8, A.mitten); }
/* медвежонок держит что-то двумя лапами перед собой (рисуется поверх) */
function bearHold(item) { return A.bear() + item + '<ellipse class="w" cx="30" cy="78" rx="10" ry="8"/><ellipse class="w" cx="70" cy="78" rx="10" ry="8"/>'; }
/* почтовая сумка через плечо */
const mailBag = '<path d="M20 60L80 110" stroke-width="5"/><path class="w" d="M60 96h44v34H60z"/><path class="w" d="M60 96h44l-4 14H64z"/>';
/* лупа */
const loupe = '<circle class="w" cx="14" cy="14" r="12"/><circle cx="14" cy="14" r="8" stroke-width="1.5"/><path d="M23 23l14 14" stroke-width="6"/>';
/* печать круглая */
function seal(x, y, r, top, mid, bot) {
  return `<circle class="w" cx="${x}" cy="${y}" r="${r}" stroke-width="2.6"/><circle cx="${x}" cy="${y}" r="${r * .74}" stroke-width="1.6"/>` +
    `<text x="${x}" y="${y - r * .34}" text-anchor="middle" class="st" style="font-size:${r * .16}px">${top || ''}</text><text x="${x}" y="${y + r * .14}" text-anchor="middle" class="b" style="font-size:${r * .23}px">${mid}</text><text x="${x}" y="${y + r * .5}" text-anchor="middle" class="st" style="font-size:${r * .19}px">${bot || ''}</text>`;
}
/* сургучная печать */
function wax(x, y, r) {
  let d = ''; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, rr = i % 2 ? r : r * .86; d += (i ? 'L' : 'M') + (x + Math.cos(a) * rr).toFixed(1) + ' ' + (y + Math.sin(a) * rr).toFixed(1); }
  return `<path class="r" d="${d}z"/><circle cx="${x}" cy="${y}" r="${r * .6}" stroke-width="2"/>` + snowflake(x, y, r * .42, 1.8);
}

const CSS = `
@page{size:A4;margin:0}
*{box-sizing:border-box}
:root,:host,.pzr{--ink:#10262e;--soft:#48606a;--ice:#d7eef5;--sun:#fbe3a6;--red:#ee5f6f}
html,body{margin:0;padding:0}
body,.pzr{font:16px/1.4 Golos,sans-serif;color:var(--ink);-webkit-print-color-adjust:exact;print-color-adjust:exact}
.sheet{width:210mm;height:297mm;padding:12mm;position:relative;overflow:hidden;page-break-after:always;break-after:page;display:flex;flex-direction:column}
.sheet:last-child{page-break-after:auto;break-after:auto}
h1,h2,h3{font-family:Dela,sans-serif;font-weight:400;margin:0;line-height:1.1}
.hand{font-family:'Marck Script',cursive}
.cav{font-family:Hand,cursive}
.small{font-size:11px;color:var(--soft)}
.art-s{display:block;width:100%;fill:none;stroke:var(--ink);stroke-width:3;stroke-linecap:round;stroke-linejoin:round;overflow:visible}
.art-s .w{fill:#fff}.art-s .f{fill:var(--ice)}.art-s .r{fill:var(--red)}.art-s .y{fill:#f8c95c}.art-s .k{fill:var(--ink)}.art-s .g{stroke:#1c6b4a}.art-s .n{fill:none}
.art-s text{fill:var(--ink);stroke:none;font:700 17px Golos,sans-serif}.art-s text.st{font-weight:700;letter-spacing:.04em}.art-s text.b{font-family:Dela,sans-serif;font-weight:400}
/* раскраска: всё белое, только глаза и мелкие точки */
.art-s.paint .f,.art-s.paint .r,.art-s.paint .y,.art-s.paint path.k{fill:#fff}
.art-s.paint .g{stroke:var(--ink)}
.cut{border:1.6px dashed var(--ink)}
.line{border-bottom:1.4px solid #9fb0b6;height:10mm}
.foot{margin-top:auto;display:flex;justify-content:space-between;align-items:flex-end;font-size:10px;color:var(--soft);padding-top:3mm}
.site{font-weight:700;color:var(--ink)}
`;
const SITE = 'novogodnie-zatei.by';
/* лапы медвежонку: в рисунке сайта у него только туловище и ступни */
const ARM = {
  ld: '<path class="w" d="M22 60Q4 74 7 98q5 9 14 3 0-17 10-30z"/>',
  rd: '<path class="w" d="M78 60Q96 74 93 98q-5 9-14 3 0-17-10-30z"/>',
  ru: '<path class="w" d="M76 66q16-20 20-44q8-4 12 2q-2 30-22 54z"/>',
  lu: '<path class="w" d="M24 66Q8 46 4 22q-8-4-12 2 2 30 22 54z"/>',
  rf: '<path class="w" d="M76 62q22 0 36 10q6 9-3 13-16-6-34-6z"/>',
  lf: '<path class="w" d="M24 62Q2 62-12 72q-6 9 3 13 16-6 34-6z"/>'
};
function bearPose(l, r, extra) { return A.bear() + (ARM[l] || '') + (ARM[r] || '') + (extra || ''); }


const L = {ICONS, ART, A, at, rot, svg, bird, esc, snowflake, star, heart, gift, envelope, bucket, bearWave, bearHold, mailBag, loupe, seal, wax, SITE, ARM, bearPose};
const GEN = {};
(function () {
const {at, svg, bird, snowflake, seal, bearWave, A, esc} = L;

const NOM = {
  '3–6': ['Главный по улыбкам', 'Мастер крепких обнимашек', 'Чемпион по уборке игрушек', 'Самый звонкий певец праздника', 'Помощник ёлочного дизайнера'],
  '7–10': ['Мастер добрых дел', 'Изобретатель зимних игр', 'Знаток снежных крепостей', 'Главный книжный следопыт', 'Хранитель семейных традиций'],
  '11–14': ['Старший агент по сюрпризам', 'Хранитель секретов Деда Мороза', 'Наставник младших агентов', 'Мастер тайных подарков', 'Командир праздничного настроения']
};

/* рамка: двойная линия и гирлянда снежинок на нитке */
function frame() {
  const W = 794, H = 1123, m = 30; let o = `<rect x="${m}" y="${m}" width="${W - 2 * m}" height="${H - 2 * m}" rx="18" stroke-width="2.4"/><rect x="${m + 9}" y="${m + 9}" width="${W - 2 * m - 18}" height="${H - 2 * m - 18}" rx="12" stroke-width="1.2"/>`;
  const sag = (x1, y1, x2, y2, n, vert) => { // нитка провисает между снежинками
    let p = '', s = '';
    for (let i = 0; i < n; i++) {
      const ax = x1 + (x2 - x1) * i / n, ay = y1 + (y2 - y1) * i / n, bx = x1 + (x2 - x1) * (i + 1) / n, by = y1 + (y2 - y1) * (i + 1) / n;
      const cx = (ax + bx) / 2 + (vert ? 10 * vert : 0), cy = (ay + by) / 2 + (vert ? 0 : 12);
      p += `M${ax.toFixed(1)} ${ay.toFixed(1)}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${bx.toFixed(1)} ${by.toFixed(1)}`;
      if (i) s += `<circle class="w" cx="${ax.toFixed(1)}" cy="${ay.toFixed(1)}" r="11" stroke="none"/>` + snowflake(ax, ay, i % 2 ? 9 : 12, 2);
    }
    return `<path d="${p}" stroke-width="1.2"/>` + s;
  };
  const k = 64;
  o += sag(k, k, W - k, k, 12) + sag(k, H - k, W - k, H - k, 12) + sag(k, k, k, H - k, 17, 1) + sag(W - k, k, W - k, H - k, 17, -1);
  [[k, k], [W - k, k], [k, H - k], [W - k, H - k]].forEach(([x, y]) => { o += `<circle class="w" cx="${x}" cy="${y}" r="20"/>` + snowflake(x, y, 15, 2.4); });
  return `<div class="frame">${svg(W, H, o)}</div>`;
}

/* лента под номинацию */
function ribbon(text) {
  return `<div class="ribbon"><svg class="art-s rib" viewBox="0 0 560 70" preserveAspectRatio="none"><path d="M0 18h46v44H0l16-22zM514 18h46l-16 22 16 22h-46z" fill="#fff"/><path d="M30 8h500v50H30z" fill="#fff" stroke-width="2.6"/><path d="M46 58l-16-6M514 58l16-6" stroke-width="2"/></svg><span>${esc(text)}</span></div>`;
}

function diploma(name, nom, blank) {
  const len = name.length, nameSize = len > 12 ? 58 : len > 9 ? 76 : 96;
  const stampBird = svg(240, 150, at(0, 52, 1.35, bird()) + seal(160, 74, 66, 'ТАЙНАЯ ПОЧТА', 'ПРОВЕРЕНО', '★ 2026 ★'));
  const bear = svg(150, 150, at(20, 18, 1, bearWave()));
  const signature = svg(260, 70, '<path d="M8 56c40-10 70-6 110-2s90 6 130-12" stroke-width="2.2"/><path d="M196 52q22-30 40-22-10 18-50 26" stroke-width="2"/>');
  return `<div class="sheet dip">${frame()}
  <div class="in">
    <h1 class="title">ДИПЛОМ</h1>
    <div class="sub">Лучший помощник Деда Мороза</div>
    ${blank ? `<div class="name blank"></div><div class="hint">имя</div>` : `<div class="name hand" style="font-size:${nameSize}px">${esc(name)}</div>`}
    ${blank ? `<div class="ribbon"><svg class="art-s rib" viewBox="0 0 560 70" preserveAspectRatio="none"><path d="M0 18h46v44H0l16-22zM514 18h46l-16 22 16 22h-46z" fill="#fff"/><path d="M30 8h500v50H30z" fill="#fff" stroke-width="2.6"/></svg><span></span></div><div class="hint">звание</div>` : ribbon('«' + nom + '»')}
    <p class="txt">${blank ? '' : esc(name) + ', '}Дед Мороз говорит тебе спасибо за помощь в этом году. Без тебя мы бы не справились!</p>
    <p class="txt2">Агент Семёныч проверил, медвежонок подтвердил.</p>
    <div class="bottom">
      <div class="bl">${stampBird}</div>
      <div class="bm"><div class="hand sig">Дед Мороз</div>${signature}<div class="date">Декабрь 2026</div></div>
      <div class="br">${bear}</div>
    </div>
  </div></div>`;
}

const css = `
.dip{padding:0}
.frame{position:absolute;inset:0}.frame .art-s{width:210mm;height:297mm}
.in{position:absolute;inset:34mm 30mm 30mm;display:flex;flex-direction:column;align-items:center;text-align:center}
.title{font-size:86px;letter-spacing:.08em;margin-top:6mm}
.sub{font-size:24px;font-weight:700;margin-top:3mm;letter-spacing:.02em}
.name{margin-top:20mm;line-height:1.05;min-height:28mm;display:flex;align-items:center}
.name.blank{width:120mm;border-bottom:2px solid var(--ink);min-height:26mm}
.hint{font-size:11px;color:var(--soft);margin-top:1mm}
.ribbon{position:relative;width:150mm;height:19mm;margin-top:7mm;display:flex;align-items:center;justify-content:center}
.ribbon .rib{position:absolute;inset:0;width:100%;height:100%}
.ribbon span{position:relative;font-weight:700;font-size:22px;margin-top:-2.4mm}
.txt{font-size:23px;line-height:1.5;margin:16mm 0 0;max-width:135mm}
.txt2{font-size:17px;margin:4mm 0 0;color:var(--soft)}
.bottom{margin-top:auto;width:100%;display:flex;align-items:flex-end;justify-content:space-between}
.bl{flex:none;width:64mm}.br{flex:none;width:46mm}
.bm{flex:1;display:flex;flex-direction:column;align-items:center;padding-bottom:2mm}
.sig{font-size:38px;line-height:1;white-space:nowrap}.bm .art-s{width:48mm;margin-top:-6mm}
.date{font-size:15px;font-weight:700;margin-top:1mm}
`;

GEN.diplom = {css, NOM, build: (kids) => kids.map(k => k.blank ? diploma('', '', true) : diploma(k.name, k.nom))};
})();
(function () {
const {at, rot, svg, bird, snowflake, seal, wax, star, heart, A, loupe, envelope} = L;

/* ---------- мелкие рисунки ---------- */
const person = (pose) => { // человечек 60x80, голова сверху
  const head = '<circle class="w" cx="30" cy="12" r="9"/>';
  const p = {
    clap: head + '<path d="M30 21v30M30 51l-10 24M30 51l10 24M30 28l-14 10 12 6M30 28l14 10-12 6"/><path d="M8 34l-6-4M8 42H0M52 34l6-4M52 42h8" stroke-width="2"/>',
    jump: head + '<path d="M30 21v26M30 47l-14 18M30 47l14 18M30 27L14 10M30 27l16-17"/><path d="M6 78q24-8 48 0" stroke-width="2"/><path d="M12 72l-4 4M48 72l4 4" stroke-width="2"/>',
    squat: '<circle class="w" cx="30" cy="30" r="9"/><path d="M30 39v18M30 57l-14-6 2 22M30 57l14-6-2 22M30 45l-18 4M30 45l18 4"/><path d="M6 76h48" stroke-width="2"/>',
    spin: head + '<path d="M30 21v30M30 51l-8 24M30 51l8 24M30 30l-16-4M30 30l16-4"/><path d="M8 50q-8-20 22-24M52 50q8-20-22-24" stroke-width="2"/><path d="M4 44l4 7 6-4M56 44l-4 7-6-4" stroke-width="2"/>',
    hug: '<circle class="w" cx="20" cy="10" r="8"/><path d="M20 18v34M20 52l-7 24M20 52l7 24M20 26l16 10-4 8"/><circle class="w" cx="42" cy="34" r="7"/><path d="M42 41v18M42 59l-5 17M42 59l5 17M42 46l-12-4"/>' + heart(31, 4, 5, 'r')
  };
  return p[pose];
};
const POW = {
  feet: '<path class="w" d="M18 8h16v26q14 2 18 10v8H14z"/><path d="M14 46h38"/><path d="M2 20h10M0 30h10M4 40h8" stroke-width="2"/>',
  eyes: '<path class="w" d="M2 30Q30 2 58 30Q30 58 2 30z"/><circle class="f" cx="30" cy="30" r="11"/><circle class="k" cx="30" cy="30" r="5"/><circle class="w" cx="33" cy="27" r="2" stroke="none"/><path d="M30 2v6M12 8l4 6M48 8l-4 6" stroke-width="2"/>',
  steps: at(4, 22, .9, A.paw) + at(30, 6, .9, A.paw) + '<text x="34" y="56" style="font-size:13px">ш-ш</text>',
  heart: heart(30, 32, 20, 'r')
};
const SHAPES = {
  star: s => star(30, 32, 26, s || 'w'),
  dot: s => `<circle class="${s || 'w'}" cx="30" cy="30" r="22"/>`,
  tri: s => `<path class="${s || 'w'}" d="M30 6l26 46H4z"/>`,
  sq: s => `<path class="${s || 'w'}" d="M8 8h44v44H8z"/>`,
  heart: s => heart(30, 32, 22, s || 'w')
};
const shape = (k, w) => `<span class="shp" style="width:${w || 14}mm">${svg(60, 60, SHAPES[k]('f'), 'thick')}</span>`;

/* ---------- общие куски ---------- */
const strip = (n) => `<div class="strip"><b>ДЕЛО АГЕНТА · ОТДЕЛ ДЕДА МОРОЗА</b><span>Лист ${n} из 3</span></div>`;
const tasks = (young) => `<div class="tasks"><h3>Первые поручения</h3><p class="o3">${young ? 'Выполнил — закрась снежинку. Взрослый может помочь.' : 'Выполнил — поставь отметку. Никто не должен догадаться, что это задание.'}</p><ul>${(young ? ['Найди дома 3 красные вещи', 'Пройди тихими шагами от двери до дивана — чтобы никто не услышал', 'Принеси взрослому что-нибудь мягкое', 'Спой песенку ёлке или игрушке'] : ['Узнай у каждого в семье его любимое новогоднее блюдо', 'Незаметно оставь кому-нибудь записку с добрыми словами', 'Найди дома 5 вещей со снежинками', 'Научи младшего (или игрушку) одной зимней игре']).map(t => `<li><span class="tk">${svg(30, 30, snowflake(15, 15, 12, 2.2))}</span>${t}</li>`).join('')}</ul></div>`;
const foot = (txt) => `<div class="foot"><span>${txt || ''}</span><span class="site">${L.SITE}</span></div>`;
const badge = () => `<div class="badge"><div class="cutc">${svg(200, 200, '<circle class="w" cx="100" cy="100" r="94" stroke-width="2"/><circle cx="100" cy="100" r="64" stroke-width="1.4"/>' + at(68, 62, 1, bird()) +
  '<path id="tp" d="M24 100a76 76 0 0 1 152 0" stroke="none"/><text style="font-size:13px;font-weight:700;letter-spacing:0" text-anchor="middle"><textPath href="#tp" startOffset="50%">АГЕНТ ТАЙНОЙ ПОЧТЫ</textPath></text><text x="100" y="186" text-anchor="middle" class="b" style="font-size:14px">2026</text>' + snowflake(30, 150, 8) + snowflake(170, 150, 8) + '')}</div><div class="small">Значок: вырежи и приклей скотчем к свитеру</div></div>`;

function card(young) {
  const back = `<div class="panel back">
    <div class="pt">ТАЙНАЯ ПОЧТА<br>ДЕДА МОРОЗА</div>
    <div class="emb">${svg(250, 150, at(0, 34, 1.5, bird()) + seal(184, 76, 60, 'ОТДЕЛ Д. М.', 'ДОПУЩЕН', 'ПЕЧАТЬ'))}</div>
    <div class="pnote">${young ? 'Это настоящий агент.<br>Помогайте ему во всех добрых делах.' : 'Предъявитель — агент Тайной почты. Всем жителям квартиры: оказывать содействие, мандарины не прятать.'}</div>
    <div class="psign">Начальник почты <b>Снегирь Семёныч</b></div>
  </div>`;
  const front = young ? `<div class="panel front y">
    <div class="pt">УДОСТОВЕРЕНИЕ АГЕНТА</div>
    <div class="row"><div class="port"><span>Нарисуй себя</span></div>
      <div class="col"><div class="lab">Моя суперсила — обведи:</div>
        <div class="pows">${[['feet', 'Быстрые ноги'], ['eyes', 'Зоркие глаза'], ['steps', 'Тихие шаги'], ['heart', 'Доброе сердце']].map(([k, t]) => `<div class="pow">${svg(60, 60, POW[k])}<span>${t}</span></div>`).join('')}</div></div></div>
    <div class="row2"><div class="fp"><span>Отпечаток<br>пальца</span></div><div class="sgn"><div class="ln"></div><span>Подпись агента (можно каракулю)</span></div></div>
  </div>` : `<div class="panel front">
    <div class="pt">УДОСТОВЕРЕНИЕ АГЕНТА</div>
    <div class="row"><div class="port"><span>Портрет</span></div>
      <div class="col">
        <div class="fld"><span>Позывной</span><div class="ln"></div></div>
        <div class="fld"><span>Номер агента</span><div class="ln num">2026-</div></div>
        <div class="fld"><span>Суперсила</span><div class="ln"></div></div>
      </div></div>
    <div class="row2"><div class="fp"><span>Отпечаток<br>пальца</span></div><div class="sgn"><div class="ln"></div><span>Подпись агента</span></div></div>
  </div>`;
  return `<div class="card cut">${back}<div class="fold"><span>сгиб</span></div>${front}</div>`;
}

/* ---------- лист 1 ---------- */
function sheet1(young) {
  const oath = young ?
    `<div class="oath"><h3>Клятва агента</h3><p class="o3">Взрослый читает, агент повторяет и поднимает правую лапку:</p>
     <p class="obig">Я — агент Деда Мороза!<br>Я храню секреты,<br>помогаю маленьким<br>и обнимаю своих!</p></div>` :
    `<div class="oath"><h3>Клятва агента</h3><p class="o3">Прочитай вслух, подняв правую руку. Свидетель — любой взрослый.</p>
     <p class="otext">Я, агент <span class="blank"></span>, обещаю:<br>хранить секреты Тайной почты, не подглядывать за подарками раньше срока, помогать тем, кто младше, и делиться мандаринами по-честному.</p>
     <div class="osig"><div><div class="ln"></div><span>подпись агента</span></div><div><div class="ln"></div><span>подпись свидетеля</span></div></div></div>
     <div class="callsign"><b>Не придумывается позывной?</b> Возьми по слову из каждого столбика.
       <table><tr><td>Снежный</td><td>Тихий</td><td>Северный</td><td>Ледяной</td><td>Ночной</td></tr><tr><td>Лис</td><td>Филин</td><td>Барс</td><td>Ветер</td><td>Снегирь</td></tr></table></div>`;
  return `<div class="sheet nab">${strip(1)}
    <h2 class="h">Удостоверение агента</h2>
    <p class="how">${young ? 'Взрослому: вырежьте карточку по пунктиру, сложите по линии сгиба рисунком наружу и склейте. Портрет и подпись малыш делает сам, отпечаток — пальчиком, натёртым карандашом.' : 'Вырежи карточку по пунктиру, сложи по линии сгиба рисунком наружу и склей. Получится плотная двусторонняя корочка. Отпечаток: натри палец простым карандашом и прижми в кружок.'}</p>
    ${card(young)}
    ${oath}
    ${tasks(young)}
    ${foot(young ? 'Для 3–6 лет' : 'Для 7–14 лет')}
  </div>`;
}

/* ---------- лист 2 ---------- */
const AB = 'АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ'.split('');
function sheet2(young) {
  if (young) {
    const acts = [['star', 'clap', 'Хлопни в ладоши'], ['dot', 'jump', 'Подпрыгни'], ['tri', 'squat', 'Присядь'], ['sq', 'spin', 'Покружись'], ['heart', 'hug', 'Обними маму или папу']];
    return `<div class="sheet nab">${strip(2)}
      <div class="hrow"><h2 class="h">Шифровальная карта</h2><div class="hbird">${svg(100, 70, at(0, 0, 1, bird()) + at(52, 26, 1, loupe))}</div></div>
      <p class="how">Каждая фигура — тайный приказ. Взрослый показывает фигуру, агент выполняет.</p>
      <div class="acts">${acts.map(([s, p, t]) => `<div class="act">${shape(s, 30)}<div class="eq">=</div><div class="pic">${svg(60, 80, person(p))}</div><div class="at">${t}</div></div>`).join('')}</div>
      <div class="mine"><h3>Теперь ты командир!</h3><p>Нарисуй в клетках фигуры — это твой приказ для взрослого. Пусть выполняет!</p>
        <div class="boxes">${'<i></i>'.repeat(6)}</div></div>
      ${foot('Для 3–6 лет')}</div>`;
  }
  const rows = [AB.slice(0, 11), AB.slice(11, 22), AB.slice(22)];
  return `<div class="sheet nab">${strip(2)}
    <div class="hrow"><h2 class="h">Шифровальная карта</h2><div class="hbird">${svg(100, 70, at(0, 0, 1, bird()) + at(52, 26, 1, loupe))}</div></div>
    <p class="how">Шифр «Буква → число». Каждая буква — это её номер в алфавите. Между словами ставь косую черту /.</p>
    <table class="ciph">${rows.map(r => `<tr class="l">${r.map(c => `<td>${c}</td>`).join('')}</tr><tr class="n">${r.map(c => `<td>${AB.indexOf(c) + 1}</td>`).join('')}</tr>`).join('')}</table>
    <p class="ex"><b>Пример:</b> ЁЛКА = 7-13-12-1 &nbsp;·&nbsp; <b>Разминка:</b> 19-15-6-4 = <span class="blank s"></span> &nbsp;·&nbsp; 14-1-15-5-1-18-10-15 = <span class="blank"></span></p>
    <h3 class="h3">Зашифруй своё послание</h3>
    <p class="how">Деду Морозу, брату, сестре или маме. Сверху пиши букву, снизу её число. Отрежь полоску и отдай адресату.</p>
    <div class="grid">${Array.from({length: 6}, () => `<div class="gr">${'<i><b></b><b></b></i>'.repeat(13)}</div>`).join('')}</div>
    ${foot('Для 7–14 лет')}</div>`;
}

/* ---------- лист 3 ---------- */
const MSG = ['АГЕНТ', 'ТЫ', 'ПРИНЯТ', 'ЖДИ', 'ЗАДАНИЕ'];
function sheet3(young) {
  const env = (inner) => `<div class="env"><div class="envart">${svg(700, 360, '<path class="w" d="M10 10h680v340H10z"/><path d="M10 10l340 190 340-190" stroke-width="2.4"/><path d="M10 350l260-150M690 350L430 200" stroke-width="1.6"/>' + wax(350, 200, 34))}</div><div class="envin">${inner}</div></div>`;
  if (young) {
    const seq = ['star', 'star', 'star', 'dot', 'tri', 'sq', 'heart'];
    return `<div class="sheet nab">${strip(3)}
      <div class="hrow"><h2 class="h">Тайное послание<br>от Деда Мороза</h2><div class="hbird b2">${svg(110, 80, at(0, 8, 1.1, bird()) + at(62, 32, 1.1, loupe))}</div></div>
      <p class="how">Взрослый показывает по шифровальной карте, агент выполняет приказы по порядку. Выполнил — закрась кружок.</p>
      <div class="seq">${seq.map(s => `<div class="sq1">${shape(s, 21)}<i></i></div>`).join('')}</div>
      <div class="win"><div class="wart">${svg(300, 130, at(10, 4, .95, L.bearWave()) + at(150, 50, 1.1, bird()) + snowflake(240, 30, 14) + snowflake(270, 80, 10) + snowflake(130, 20, 9))}</div><div class="wt"><h2>Ты принят<br>в агенты!</h2><p>Жди задание. Его принесёт Семёныч.</p></div></div>
      <div class="row36">${badge()}<div class="selfp"><b>Нарисуй себя в шапке агента</b><span>Как у Семёныча: круглая, с полями</span></div></div>
      ${foot('Для 3–6 лет')}</div>`;
  }
  let cells = '', nums = [];
  MSG.forEach((w, i) => { nums.push(w.split('').map(c => AB.indexOf(c) + 1).join('-')); cells += `<div class="word">${w.split('').map(c => `<div class="lc"><span>${AB.indexOf(c) + 1}</span><i></i></div>`).join('')}</div>`; });
  return `<div class="sheet nab">${strip(3)}
    <h2 class="h">Тайное послание<br>от Деда Мороза</h2>
    <p class="how">Это послание пришло по Тайной почте. Расшифруй его по шифровальной карте.</p>
    <div class="envwrap">${svg(700, 120, '<path class="w" d="M10 110V40h680v70" stroke-width="2.4"/><path d="M10 40l340 60 340-60" stroke-width="2"/>' + wax(350, 96, 22) + at(560, -40, 1.1, bird()) + at(620, -6, 1.1, loupe))}</div><div class="code">${nums.map(n => `<span>${n}</span>`).join(' / ')}</div>
    <div class="words">${cells}</div>
    <p class="how c">Расшифровал? Покажи взрослому и никому больше.</p>
    <h3 class="h3">Зашифруй ответ Деду Морозу</h3>
    <p class="how">Например: СПАСИБО или Я ГОТОВ. Сверху буква, снизу число. Положи лист под ёлку — Семёныч передаст.</p>
    <div class="grid">${Array.from({length: 2}, () => `<div class="gr">${'<i><b></b><b></b></i>'.repeat(13)}</div>`).join('')}</div>
    <div class="bot3"><div class="adult">Для взрослого: АГЕНТ ТЫ ПРИНЯТ ЖДИ ЗАДАНИЕ. «Задание» — это квест по дому от Семёныча. Если квеста не будет, скажите, что задание — помочь украсить дом к празднику.</div></div>
    ${foot('Для 7–14 лет')}</div>`;
}

const css = `
.nab{padding:10mm 12mm}
.strip{background:var(--sun);border:1.6px solid var(--ink);border-radius:3mm;padding:2.4mm 5mm;display:flex;justify-content:space-between;align-items:center;font-size:13px;letter-spacing:.06em}
.h{font-size:30px;margin-top:5mm}.h3{font-size:20px;margin-top:5mm}
.how{font-size:13.5px;margin:2mm 0 0;color:var(--soft)}.how.c{text-align:center;margin-top:4mm}
.hrow{display:flex;justify-content:space-between;align-items:flex-end}.hbird{width:30mm}.hbird.b2{width:34mm}
.card{margin-top:6mm;height:112mm;display:flex;border-radius:2mm}
.panel{flex:1;padding:5mm 6mm;display:flex;flex-direction:column}
.fold{width:0;border-left:1.4px dotted var(--ink);position:relative}.fold span{position:absolute;top:-5mm;left:-5mm;font-size:9px;color:var(--soft)}
.pt{font-family:Dela;font-size:17px;text-align:center;line-height:1.15}
.back .emb{width:62mm;margin:5mm auto 0}.pnote{font-size:12px;text-align:center;margin-top:4mm}.psign{font-size:11px;text-align:center;margin-top:auto}
.row{display:flex;gap:4mm;margin-top:4mm}.port{width:30mm;height:38mm;border:1.6px solid var(--ink);border-radius:2mm;display:flex;align-items:flex-end;justify-content:center;padding-bottom:1.5mm}.port span,.fp span{font-size:9px;color:var(--soft);text-align:center}
.col{flex:1;display:flex;flex-direction:column;gap:3mm}.fld span{font-size:10px;color:var(--soft)}.ln{border-bottom:1.4px solid var(--ink);height:7mm}.ln.num{font-weight:700;font-size:15px;display:flex;align-items:flex-end}
.row2{display:flex;gap:5mm;margin-top:auto;align-items:flex-end}.fp{width:22mm;height:22mm;border:1.6px dashed var(--ink);border-radius:50%;display:flex;align-items:center;justify-content:center}.sgn{flex:1}.sgn span{font-size:10px;color:var(--soft)}
.lab{font-size:11px;font-weight:700}.pows{display:grid;grid-template-columns:1fr 1fr;gap:1.5mm}.pow{display:flex;flex-direction:column;align-items:center;font-size:9.5px;border:1px solid #c5d2d6;border-radius:2mm;padding:1mm}.pow .art-s{width:12mm;height:12mm}.pow{font-size:10.5px}
.oath{margin-top:7mm;border:2px solid var(--ink);border-radius:3mm;padding:5mm 7mm}.oath h3{font-size:20px}.o3{font-size:12px;color:var(--soft);margin:1mm 0 0}
.otext{font-size:16px;line-height:1.7;margin:3mm 0 0}.blank{display:inline-block;width:52mm;border-bottom:1.4px solid var(--ink)}.blank.s{width:24mm}
.obig{font-size:26px;font-weight:700;line-height:1.35;text-align:center;margin:4mm 0 2mm}
.osig{display:flex;gap:12mm;margin-top:6mm}.osig>div{flex:1}.osig span{font-size:10px;color:var(--soft)}
.callsign{margin-top:6mm;font-size:13px}.callsign table{border-collapse:collapse;margin-top:2mm;width:100%}.callsign td{border:1px solid #c5d2d6;padding:1.5mm 2mm;text-align:center;font-weight:700}
.ciph{border-collapse:collapse;width:100%;margin-top:5mm;table-layout:fixed}.ciph td{border:1.4px solid var(--ink);text-align:center}.ciph .l td{font-family:Dela;font-size:22px;padding-top:1.5mm;background:var(--ice)}.ciph .n td{font-weight:700;font-size:19px;padding:1mm 0 2.5mm}.ciph tr.l:not(:first-child) td{border-top-width:3px}
.ex{font-size:14px;margin:4mm 0 0}
.grid{margin-top:3mm;display:flex;flex-direction:column;gap:3.4mm}.gr{display:flex}.gr i{flex:1;border:1.2px solid var(--ink);margin-left:-1.2px;display:flex;flex-direction:column}.gr b{height:9mm}.gr b+b{border-top:1px dashed #9fb0b6}
.acts{margin-top:5mm;display:flex;flex-direction:column;gap:3mm}.act{display:flex;align-items:center;gap:5mm;border:1.6px solid var(--ink);border-radius:3mm;padding:2mm 6mm}.act .eq{font-family:Dela;font-size:30px}.act .pic{width:24mm;height:30mm}.act .pic .art-s{height:100%}.act .at{font-size:22px;font-weight:700}
.shp{display:inline-block}
.mine{margin-top:6mm}.mine h3{font-size:22px}.mine p{font-size:14px;margin:1mm 0 3mm}.boxes{display:flex;gap:3mm}.boxes i{flex:1;height:26mm;border:1.6px solid var(--ink);border-radius:2mm}
.code{font-family:Dela;font-size:22px;letter-spacing:.02em;text-align:center;line-height:1.6;margin-top:6mm;border:2px solid var(--ink);border-radius:3mm;padding:5mm;background:var(--ice)}
.words{display:flex;flex-wrap:wrap;gap:4mm 9mm;justify-content:center;margin-top:7mm}.word{display:flex}.lc{display:flex;flex-direction:column;align-items:center;width:12.5mm}.lc span{font-size:12px;font-weight:700;color:var(--soft)}.lc i{width:11mm;height:13mm;border:1.6px solid var(--ink);display:block}
.bot3{margin-top:auto;display:flex;gap:6mm;align-items:flex-end}.adult{flex:1;transform:rotate(180deg);font-size:10.5px;color:var(--soft);border:1px dashed #9fb0b6;padding:3mm;border-radius:2mm}
.badge{width:48mm;text-align:center}.badge .cutc{border:1.6px dashed var(--ink);border-radius:50%;padding:1.5mm}.badge .small{font-size:9px;margin-top:1mm}
.seq{display:flex;justify-content:space-between;margin-top:8mm}.sq1{display:flex;flex-direction:column;align-items:center;gap:4mm}.sq1 i{width:12mm;height:12mm;border:1.6px solid var(--ink);border-radius:50%}
.win{display:flex;align-items:center;gap:6mm;margin-top:10mm;border:2px solid var(--ink);border-radius:4mm;padding:4mm 6mm}.wart{width:85mm}.wt h2{font-size:32px}.wt p{font-size:15px;margin:2mm 0 0}
.nab>.badge{margin:8mm auto 0}
.thick{stroke-width:4.5}
.tasks{margin-top:6mm}.tasks h3{font-size:20px}.tasks ul{list-style:none;padding:0;margin:3mm 0 0;display:grid;grid-template-columns:1fr 1fr;gap:3mm 8mm}.tasks li{display:flex;gap:3mm;align-items:center;font-size:14px}.tk{width:9mm;flex:none}
.envwrap{margin-top:5mm}.code{margin-top:0;border-top:none;border-radius:0 0 3mm 3mm}.code span{white-space:nowrap}
.seq .shp{width:23mm!important}.sq1 i{width:14mm;height:14mm}.win{margin-top:14mm}.wart{width:95mm}.wt h2{font-size:36px}
.row36{display:flex;gap:8mm;margin-top:10mm;flex:1;min-height:0;align-items:stretch}.row36 .badge{width:62mm;align-self:flex-end}.selfp{flex:1;border:2px solid var(--ink);border-radius:4mm;padding:4mm 5mm;display:flex;flex-direction:column}.selfp b{font-size:18px}.selfp span{font-size:12px;color:var(--soft)}
.bot3{margin-top:5mm}.bot3 .badge{width:40mm}.lc i{height:13mm!important}.words{margin-top:5mm!important}
.lc{width:14mm}.lc i{width:12.5mm;height:15mm}.words{gap:6mm 10mm}
`;
GEN.kit = {css, build: (young) => [sheet1(young), sheet2(young), sheet3(young)]};
})();
(function () {
const {at, rot, svg, bird, snowflake, star, heart, gift, envelope, bucket, A, mailBag, loupe} = L;
const W = 600, H = 740;
const flakes = (pts) => pts.map(([x, y, r]) => snowflake(x, y, r || 10, 2)).join('');
const ground = (y) => `<path class="w" d="M-20 ${y}Q150 ${y - 26} 300 ${y - 6}T620 ${y - 12}V${H + 20}H-20z"/>`;
let CLIP = 0;
/* задний план, чтобы верх листа не пустовал: ёлочки, домик, солнце, облака */
function fir(x, base, h) {
  const w = h * .42; let d = '';
  [[0, .45], [.28, .62], [.52, .8]].forEach(([t, k]) => { const top = base - h + h * t, bot = top + h * .48; d += `M${x} ${top}L${x + w * k} ${bot}H${x - w * k}z`; });
  return `<path class="w" d="M${x - 5} ${base}v${-h * .12}h10v${h * .12}"/><path class="g" fill="#fff" d="${d}"/>`;
}
function house(x, y, s) {
  return at(x, y, s, '<path class="w" d="M10 50h100v70H10z"/><path class="r" d="M0 54L60 6l60 48z"/><path class="w" d="M84 10h14v26l-14-11z"/><path d="M90 6q-8-10 4-16t2-16" stroke-width="2.4"/>' +
    '<path class="w" d="M24 66h26v24H24zM37 66v24M24 78h26"/><path class="w" d="M68 74h26v46H68z"/><circle class="k" cx="88" cy="98" r="2.4"/><path d="M10 120h100" stroke-width="3"/>');
}
const cloud = (x, y, k) => at(x, y, k || 1, '<path class="w" d="M10 40q-12-2-10-14 2-12 16-10 4-16 22-14 14 2 18 14 14-4 20 8 6 14-8 16z"/>');
const sun = (x, y, r) => { let d = ''; for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5; d += `M${(x + Math.cos(a) * (r + 8)).toFixed(1)} ${(y + Math.sin(a) * (r + 8)).toFixed(1)}L${(x + Math.cos(a) * (r + 22)).toFixed(1)} ${(y + Math.sin(a) * (r + 22)).toFixed(1)}`; } return `<path d="${d}" stroke-width="3"/><circle class="y" cx="${x}" cy="${y}" r="${r}"/>`; };
const backHill = (y0, y1) => `<path class="w" d="M-20 ${y0}Q160 ${y0 - 50} 320 ${y0 - 10}T620 ${y1}V${y0 + 140}H-20z"/>`;


/* ---------- 1. Лепим снеговика: 6 снежков в куче ---------- */
function s1(mark) {
  let pile = '';
  [[240, 700], [282, 700], [324, 700], [261, 664], [303, 664], [282, 628]].forEach(([x, y]) => { pile += `<circle class="w" cx="${x}" cy="${y}" r="21"/><path d="M${x - 9} ${y - 7}q7-6 14-2" stroke-width="1.8"/>`; });
  const snowman = `<circle class="w" cx="440" cy="520" r="112"/><circle class="w" cx="440" cy="350" r="74"/>` +
    `<circle class="k" cx="440" cy="322" r="6"/><circle class="k" cx="440" cy="356" r="6"/><circle class="k" cx="440" cy="390" r="6"/>` +
    `<path d="M372 340l-70-52M318 300l-20 0M318 300l-6-18M508 340l66-60M560 292l18 4M560 292l4-20" stroke-width="5"/>` +
    `<path class="r" d="M372 410q68 22 136 0l-4 18q-64 20-128 0z"/><path class="r" d="M478 414l22 4-6 50-22-4z"/>`;
  const ball = `<circle class="w" cx="228" cy="560" r="76"/><path d="M184 530q24-20 54-12M190 596q36 14 72-8" stroke-width="2.4"/>`;
  const bear = at(-6, 380, 2, L.bearPose('ld', 'rf'));
  return svg(W, H, sun(80, 80, 34) + cloud(200, 40, 1.4) + cloud(470, 70, 1.2) + flakes([[330, 150, 12], [560, 190, 10], [40, 250, 10]]) +
    backHill(470, 430) + fir(60, 470, 150) + fir(130, 462, 110) + house(180, 330, 1.05) + fir(560, 440, 120) +
    ground(640) + snowman + bucket(394, 232, 1.55) + at(404, 140, 1.45, bird()) + ball + bear + pile + (mark ? '<circle cx="282" cy="668" r="72" stroke="#d0213a" stroke-width="7"/>' : ''), 'paint');
}

/* ---------- 2. Сани с подарками: 7 подарков ---------- */
function s2() {
  let boxes = '';
  const rows = [[4, 62, 52], [2, 66, 50], [1, 70, 52]];
  let y = 520, k = 0;
  rows.forEach(([n, w, h]) => { const total = n * w + (n - 1) * 4, x0 = 380 - total / 2; y -= h; for (let i = 0; i < n; i++) boxes += gift(x0 + i * (w + 4), y, w, h, k++); });
  const sled = '<path class="w" d="M230 520h300v20H230z"/><path d="M250 540v24M380 540v24M510 540v24" stroke-width="4"/><path d="M200 564h330q40 0 46-30" stroke-width="5"/><path d="M200 564q-14 0-12-12" stroke-width="5"/>';
  const top = 520 - 52 - 50 - 52;
  // склон: от (0,700) до (600,400), угол ~26.6°
  const g = `<g transform="translate(250 548) rotate(-26.6) scale(1.2) translate(-380 -564)">${sled + boxes + at(350, top - 62, 1.15, bird())}</g>`;
  const bear = at(430, 232, 1.5, L.bearPose('lf', 'rd'));
  return svg(W, H, sun(520, 80, 30) + cloud(260, 50, 1.3) + flakes([[60, 60, 12], [400, 150, 10], [180, 170, 9]]) +
    backHill(400, 360) + house(20, 250, 1.1) + fir(180, 392, 130) + fir(240, 386, 100) + fir(330, 380, 90) +
    g + '<path d="M392 446Q420 400 416 352" stroke-width="2.6"/>' + bear, 'paint');
}

/* ---------- 3. Ёлка: 8 шаров, два одинаковых (полоски) ---------- */
function pat(x, y, r, kind) {
  const id = 'cb' + (CLIP++);
  const c = `<path d="M${x - 6} ${y - r}h12v-8h-12z" class="w"/><path d="M${x} ${y - r - 8}v-12" stroke-width="2"/><circle class="w" cx="${x}" cy="${y}" r="${r}"/>`;
  const p = {
    stripes: `<path d="M${x - r} ${y - 9}h${2 * r}M${x - r} ${y + 9}h${2 * r}" stroke-width="2.4"/><path d="M${x - r} ${y - 3}h${2 * r}M${x - r} ${y + 3}h${2 * r}" stroke-width="1.4"/>`,
    dots: [[-12, -10], [10, -12], [0, 4], [-14, 12], [13, 11]].map(([a, b]) => `<circle class="k" cx="${x + a}" cy="${y + b}" r="3"/>`).join(''),
    zigzag: `<path d="M${x - r} ${y}l8-10 8 10 8-10 8 10 8-10 8 10 8-10" stroke-width="2.4"/>`,
    grid: `<path d="M${x - 10} ${y - r}v${2 * r}M${x + 10} ${y - r}v${2 * r}M${x - r} ${y - 10}h${2 * r}M${x - r} ${y + 10}h${2 * r}" stroke-width="1.8"/>`,
    wave: `<path d="M${x - r} ${y - 6}q10-10 20 0t20 0t20 0M${x - r} ${y + 10}q10-10 20 0t20 0t20 0" stroke-width="2"/>`,
    heart: heart(x, y + 2, 11),
    moon: `<path d="M${x + 4} ${y - 14}a14 14 0 1 0 0 28a11 11 0 1 1 0-28z"/>`,
    diag: `<path d="M${x - r} ${y + r}L${x + r} ${y - r}M${x - r + 10} ${y + r + 6}L${x + r + 6} ${y - r + 10}" stroke-width="2"/>`
  };
  return c + `<clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r - 1.5}"/></clipPath><g clip-path="url(#${id})">${p[kind]}</g>`;
}
const BALLS3 = [[250, 590, 'stripes'], [390, 606, 'dots'], [530, 588, 'zigzag'], [300, 462, 'grid'], [480, 452, 'stripes'], [340, 342, 'wave'], [440, 332, 'heart'], [390, 236, 'moon']];
function tree() {
  const tier = (yTop, yBot, half, cx) => {
    let d = `M${cx} ${yTop}L${cx + half} ${yBot}`; const n = 7;
    for (let i = n; i > 0; i--) { const x = cx - half + 2 * half * (i - .5) / n; d += `Q${x} ${yBot - 22} ${cx - half + 2 * half * (i - 1) / n} ${yBot}`; }
    return `<path class="g" d="${d}z" fill="#fff"/>`;
  };
  return '<path class="w" d="M360 640h60v60h-60z"/><path class="w" d="M330 700h120l-10 56H340z"/>' + tier(330, 660, 250, 390) + tier(230, 520, 190, 390) + tier(150, 390, 135, 390) + tier(90, 270, 90, 390);
}
function s3(mark) {
  const balls = BALLS3.map(([x, y, k]) => pat(x, y, 28, k)).join('');
  const bear = at(-30, 548, 1.75, L.bearPose('ld', 'ru')) + pat(152, 552, 24, 'diag');
  const marks = mark ? `<circle cx="250" cy="590" r="44" stroke="#d0213a" stroke-width="7"/><circle cx="480" cy="452" r="44" stroke="#d0213a" stroke-width="7"/>` : '';
  return svg(760, 900, flakes([[70, 110, 16], [660, 120, 14], [720, 300, 11], [60, 330, 12], [680, 470, 9]]) + ground(740).replace(/620/g, '780') + tree() + gift(470, 694, 64, 52, 1) + gift(546, 706, 52, 40, 2) + gift(250, 702, 56, 44, 0) + gift(300, 800, 90, 70, 2) + gift(400, 820, 70, 54, 0) + gift(560, 790, 100, 80, 1) + '<path d="M40 860q40-14 80 0M640 880q30-10 60 0" stroke-width="2"/>' + balls + star(390, 70, 36) +
    at(424, 34, 1.3, bird()) + bear + marks, 'paint', 'max-height:100%');
}

/* ---------- 4. Почта: 5 звёздочек ---------- */
const STARS4 = [];
function s4(mark) {
  STARS4.length = 0;
  const st = (x, y, r) => { STARS4.push([x, y]); return star(x, y, r || 10); };
  let env = '';
  [[60, 620, -8], [150, 628, 6], [240, 620, -4], [320, 630, 10], [100, 570, 12], [190, 576, -10], [280, 570, 4], [140, 520, -4], [230, 528, 8], [180, 474, 6], [260, 480, -10]].forEach(([x, y, d]) => { env += envelope(x - 50, y - 33, 100, 66, d); });
  const bx0 = 140, by0 = 338, bs = 1.6;
  const semen = at(bx0, by0, bs, bird()) + st(bx0 + 36 * bs, by0 + 9 * bs, 6.5);
  const held = envelope(bx0 + 86, by0 + 46, 70, 48, 10) + st(bx0 + 121, by0 + 72, 9);
  const bx = 370, by = 370, s = 1.7;
  const bear = at(bx, by, s, L.bearPose('ld', 'rd') + mailBag) + st(bx + 82 * s, by + 116 * s, 10);
  const drift = `<path class="w" d="M420 740q30-56 84-40 40-30 96 6v40H420z"/>` + st(520, 718, 10);
  const mitten = at(20, 664, 1.8, '<path class="r" d="M4 26Q-2 2 14 2q12 0 13 14 4-6 9-2 4 5-9 14v4H5z"/><path class="w" d="M3 27h27v9H3z"/>') + st(20 + 14 * 1.8, 664 + 15 * 1.8, 9);
  const sign = '<path d="M420 130v220M560 130v220" stroke-width="5"/><path class="w" d="M380 60h220v90H380z"/><text x="490" y="100" text-anchor="middle" class="b" style="font-size:24px">ПОЧТА</text><text x="490" y="130" text-anchor="middle" style="font-size:16px">Деда Мороза</text>';
  const marks = mark ? STARS4.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="22" stroke="#d0213a" stroke-width="6"/>`).join('') : '';
  return svg(W, H, cloud(40, 40, 1.2) + cloud(250, 90, 1) + flakes([[200, 50, 10], [330, 40, 12]]) + house(20, 190, 2.2) + fir(330, 520, 150) + sign + ground(660) + env + semen + held + bear + drift + mitten + marks, 'paint');
}

/* ---------- 5. Точки 1–20: сани ---------- */
const DOTS = [[20, 5], [20, 60], [35, 92], [25, 112], [55, 124], [115, 126], [175, 126], [235, 122], [270, 104], [282, 80], [268, 64], [254, 86], [232, 96], [222, 68], [240, 40], [220, 24], [195, 52], [110, 52], [85, 18], [55, 0]];
function s5(solved) {
  const sx = 1.85, ox = 40, oy = 70;
  const P = DOTS.map(([x, y]) => [ox + x * sx, oy + y * sx]);
  let dots = '';
  if (solved) dots += `<path d="M${P.map(p => p.map(v => v.toFixed(1)).join(' ')).join('L')}Z" stroke="#d0213a" stroke-width="5"/>`;
  const cx = ox + 150 * sx, cy = oy + 70 * sx;
  P.forEach(([x, y], i) => {
    const dx = x - cx, dy = y - cy, l = Math.hypot(dx, dy) || 1;
    dots += `<circle class="k" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5.5" stroke="none"/><text x="${(x + dx / l * 22).toFixed(0)}" y="${(y + dy / l * 22 + 7).toFixed(0)}" text-anchor="middle" style="font-size:20px">${i + 1}</text>`;
  });
  const moon = '<path class="w" d="M520 30a44 44 0 1 0 36 74a36 36 0 1 1-36-74z"/>';
  const hill = '<path class="w" d="M-20 760V600Q160 470 330 500T620 540V760z"/>';
  const heroes = at(190, 370, 1.65, A.bearBack) + at(380, 452, 1.5, bird()) + fir(70, 640, 150) + fir(130, 660, 100) + fir(520, 600, 140) + fir(470, 640, 90) + '<path class="w" d="M220 700h150v14H220z"/><path d="M232 714v14M358 714v14M210 728h170q16 0 18-14" stroke-width="4"/>';
  return svg(W, H, (solved ? '' : flakes([[60, 430, 11], [560, 330, 12], [520, 450, 9], [130, 520, 8], [300, 30, 10]])) + moon + dots + hill + heroes + '<path d="M60 680q30-10 60-2M440 640q30-12 70-4" stroke-width="2"/>', 'paint');
}

const SCENES = [
  {t: 'Лепим снеговика', level: 1, age: '3+', task: 'Посчитай снежки в куче. Сколько их?', f: s1},
  {t: 'Сани с подарками', level: 1, age: '3+', task: 'Посчитай подарки на санках. Сколько их?', f: s2},
  {t: 'Наряжаем ёлку', level: 2, age: '5+', task: 'Найди на ёлке два одинаковых шара.', f: () => s3()},
  {t: 'Почта Деда Мороза', level: 2, age: '5+', task: 'Найди 5 спрятанных звёздочек.', f: () => s4()},
  {t: 'Звёздная ночь', level: 3, age: '7+', task: 'Соедини точки от 1 до 20, а потом 20 с 1. Что получилось?', f: () => s5()}
];
const lvl = (n) => Array.from({length: 3}, (_, i) => `<span class="lv ${i < n ? 'on' : ''}">${svg(30, 30, snowflake(15, 15, 12, 2.4))}</span>`).join('');
function sheet(sc, i) {
  return `<div class="sheet pnt"><div class="ph"><div><div class="ser">ЗИМА С СЕМЁНЫЧЕМ · ${i + 1} из 5</div><h2>${sc.t}</h2></div><div class="lvl">${lvl(sc.level)}<span>${sc.age}</span></div></div>
    <div class="pic">${sc.f()}</div>
    <div class="task"><b>Задание:</b> ${sc.task} <span class="ans"></span></div>
    <div class="foot"><span>Раскрась как хочешь. Ответы — на последнем листе.</span><span class="site">${L.SITE}</span></div></div>`;
}
function answers() {
  const mini = (g, cap) => `<div class="mini"><div class="mp">${g}</div><p>${cap}</p></div>`;
  return `<div class="sheet pnt ansh"><div class="ph"><div><div class="ser">ЗИМА С СЕМЁНЫЧЕМ · ДЛЯ ВЗРОСЛЫХ</div><h2>Ответы</h2></div></div>
  <ol class="al">
    <li><b>Лепим снеговика.</b> В куче 6 снежков. Ком, который катит медвежонок, и снеговик в счёт не входят.</li>
    <li><b>Сани с подарками.</b> На санках 7 подарков: 4 внизу, 2 посередине и 1 сверху, на нём сидит Семёныч.</li>
    <li><b>Наряжаем ёлку.</b> Одинаковые шары — с полосками: нижний слева и средний справа. Шар в лапах у медвежонка на ёлку ещё не повесили.</li>
    <li><b>Почта Деда Мороза.</b> Звёздочки: на шапке Семёныча, на конверте у него в лапах, на почтовой сумке медвежонка, в сугробе справа, на варежке слева внизу.</li>
    <li><b>Звёздная ночь.</b> Получаются сани Деда Мороза. Если малыш путает числа после 10, ведите его пальцем, а он называет следующее число.</li>
  </ol>
  <h3 class="tip">Как играть</h3>
  <ul class="tips">
    <li>Раскрашивайте вместе: взрослый берёт Семёныча, ребёнок — медвежонка. Потом меняетесь.</li>
    <li>Малышам 3–4 лет задание читает взрослый. Считайте вслух, касаясь пальцем каждого предмета.</li>
    <li>Ошибся — не беда. Скажите: «Давай проверим ещё раз вместе» и посчитайте снова.</li>
    <li>Готовые листы можно повесить на ёлку или подарить бабушке с подписью «от агента».</li>
  </ul>
  <div class="minis">${mini(s1(true), 'Снеговик: 6 снежков')}${mini(s2(), 'Санки: 7 подарков')}${mini(s3(true), 'Ёлка: два одинаковых шара')}${mini(s4(true), 'Почта: 5 звёздочек')}${mini(s5(true), 'Точки: сани')}</div>
  <div class="foot"><span>Можно печатать в ч/б. Если чернил мало — включите «черновик»: контуры останутся.</span><span class="site">${L.SITE}</span></div></div>`;
}
const css = `
.pnt{padding:10mm 12mm}
.ph{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:2px solid var(--ink);padding-bottom:3mm}
.ser{font-size:12px;font-weight:700;letter-spacing:.08em;color:var(--soft)}.ph h2{font-size:30px;margin-top:1mm}
.lvl{display:flex;align-items:center;gap:1mm;font-weight:700;font-size:16px}.lv{width:8mm;opacity:.25}.lv.on{opacity:1}.lvl span:last-child{margin-left:2mm}
.pic{flex:1;display:flex;align-items:center;justify-content:center;min-height:0;margin-top:3mm}.pic .art-s{height:100%;width:auto;max-width:100%}
.pnt .art-s{stroke-width:3.4}
.task{font-size:15px;border:1.6px solid var(--ink);border-radius:3mm;padding:3mm 5mm;margin-top:3mm}.ans{display:inline-block;width:30mm;border-bottom:1.4px solid var(--ink)}
.al{font-size:15px;line-height:1.5;padding-left:6mm;margin:6mm 0 0}.al li{margin-bottom:2.5mm}
.minis{display:flex;gap:4mm;margin-top:4mm}.mini{flex:1;text-align:center}.mp{border:1px solid #c5d2d6;border-radius:2mm;padding:1mm}.mini p{font-size:12px;margin:1mm 0 0}
.mini .art-s{stroke-width:3}
.tip{font-size:20px;margin-top:5mm}.tips{font-size:14px;line-height:1.5;padding-left:6mm;margin:2mm 0 0}.minis{margin-top:5mm;display:grid;grid-template-columns:repeat(3,1fr);gap:3mm 4mm}.mp{height:64mm;display:flex;align-items:center;justify-content:center}.mp .art-s{height:100%;width:auto}
`;
GEN.color = {css, build: () => SCENES.map(sheet).concat(answers())};
})();
(function () {
const {at, svg, bird, snowflake, star, heart, gift, A, mailBag} = L;

const LIKE = {
  'санки': '<path class="w" d="M8 30h44v7H8z"/><path d="M12 37v8M48 37v8" stroke-width="2.5"/><path d="M4 45h48q8 0 8-8" stroke-width="3"/><path d="M8 30Q0 22 6 14" stroke-width="2"/>',
  'книжки': '<path class="w" d="M6 14q12-6 24 2v34q-12-8-24-2z"/><path class="w" d="M54 14q-12-6-24 2v34q12-8 24-2z"/><path d="M12 24q6-2 12 1M12 32q6-2 12 1M36 25q6-3 12-1M36 33q6-3 12-1" stroke-width="1.8"/>',
  'рисовать': '<path class="w" d="M14 50l-4 10 10-4 34-34-6-6z"/><path d="M42 18l6 6M10 60l4-4" stroke-width="2"/><path d="M6 40q6-6 10 0t10 0" stroke-width="2"/>',
  'конструктор': '<path class="w" d="M6 34h24v18H6zM30 34h24v18H30zM18 16h24v18H18z"/><path class="w" d="M10 30h6v4h-6zM20 30h6v4h-6zM34 30h6v4h-6zM44 30h6v4h-6zM22 12h6v4h-6zM32 12h6v4h-6z" stroke-width="2"/>',
  'животные': '<path class="w" d="M12 22L10 6l14 10h12l14-10-2 16q6 8 4 18-4 16-22 16T8 40q-2-10 4-18z"/><circle class="k" cx="23" cy="32" r="2.6"/><circle class="k" cx="37" cy="32" r="2.6"/><path d="M30 38v4M24 44q6 4 12 0M4 38l12 2M4 46l12-2M56 38l-12 2M56 46l-12-2" stroke-width="1.8"/>',
  'танцы': '<path d="M20 46V12l26-6v34" stroke-width="3"/><ellipse class="w" cx="14" cy="46" rx="7" ry="5.5"/><ellipse class="w" cx="40" cy="40" rx="7" ry="5.5"/><path d="M20 20l26-6" stroke-width="3"/>'
};
const FACE = {
  'послушным': '<circle class="w" cx="30" cy="32" r="22"/><path d="M19 30q4-4 8 0M33 30q4-4 8 0M22 40q8 7 16 0" stroke-width="2.4"/><ellipse cx="30" cy="6" rx="14" ry="4" stroke-width="2"/>',
  'смелым': '<circle class="w" cx="30" cy="32" r="22"/><path d="M18 23q5-3 10 0M32 23q5-3 10 0" stroke-width="2.4"/><circle class="k" cx="23" cy="30" r="2.6"/><circle class="k" cx="37" cy="30" r="2.6"/><path d="M20 39q10 9 20 0" stroke-width="2.6"/>',
  'весёлым': '<circle class="w" cx="30" cy="32" r="22"/><path d="M19 30q4-5 8 0M33 30q4-5 8 0" stroke-width="2.4"/><path class="w" d="M19 38h22q-2 12-11 12t-11-12z"/>',
  'иногда вредным': '<circle class="w" cx="30" cy="32" r="22"/><circle class="k" cx="23" cy="29" r="2.6"/><path d="M33 29h8" stroke-width="2.4"/><path d="M21 40h18" stroke-width="2.4"/><path class="r" d="M29 40h9v5q-4 6-9 0z"/>'
};
const icon = (g, w) => `<div class="ico" style="width:${w || 22}mm">${svg(60, 60, g)}</div>`;
const head = `<div class="lh"><div><div class="to">Дедушке Морозу</div><div class="hands">Лично в руки</div></div><div class="hb">${svg(150, 110, at(54, 4, 1.4, bird()) + '<path d="M96 60Q60 56 40 64" stroke-width="3"/>' + at(-36, -18, .7, mailBag.replace('<path d="M20 60L80 110" stroke-width="5"/>', '')) + L.envelope(14, 44, 26, 16, -12))}</div></div>`;
const fold = svg(200, 50, '<path class="w" d="M4 6h40v38H4z"/><path d="M4 19h40M4 32h40" stroke-dasharray="3 3" stroke-width="1.4"/><path d="M54 25h18M66 19l6 6-6 6" stroke-width="2"/><path class="w" d="M84 12h40v13H84z"/><path d="M84 25h40" stroke-width="1.4"/><path d="M134 25h18M146 19l6 6-6 6" stroke-width="2"/><path class="w" d="M162 12h34v24H162z"/><path d="M162 12l17 12 17-12" stroke-width="1.6"/>');
const adult = (young) => `<div class="cutl"><span>✂ отрежь и оставь себе</span></div>
  <div class="ad"><div class="adt"><b>Взрослому.</b> Сложите письмо втрое и положите под ёлку или в жёлтую папку. Ответ придёт через ночь.
  Вечером сделайте бесплатное письмо от Деда Мороза на ${L.SITE} с именем ребёнка и утром положите его на место этого письма.${young ? ' Дед Мороз поблагодарит за рисунок.' : ' Если ребёнок задал вопрос, впишите его и ответ в поля «Вопрос из письма» и «Ответ Деда Мороза».'}</div><div class="fold">${fold}</div></div>`;

function versionA() {
  return `<div class="sheet let">${head}
    <div class="r1"><span class="q">Меня зовут</span><div class="bl big"></div></div>
    <div class="r1"><span class="q">Мне</span>${[3, 4, 5, 6, 7].map(n => `<span class="num">${n}</span>`).join('')}<span class="q">лет</span><span class="hint">обведи</span></div>
    <div class="q2">Я люблю… <span class="hint">обведи</span></div>
    <div class="likes">${Object.keys(LIKE).map(k => `<div class="it">${icon(LIKE[k], 19)}<span>${k}</span></div>`).join('')}</div>
    <div class="q2">В этом году я был(а)… <span class="hint">обведи</span></div>
    <div class="likes">${Object.keys(FACE).map(k => `<div class="it">${icon(FACE[k], 19)}<span>${k}</span></div>`).join('')}</div>
    <div class="row3">
      <div class="draw"><span>Нарисуй, что ты хочешь в подарок</span></div>
      <div class="palm"><span>Моя ладошка</span><small>Положи руку и обведи карандашом</small></div>
    </div>
    ${adult(true)}
  </div>`;
}
const PHR = ['Здравствуй, Дедушка Мороз! Меня зовут', 'В этом году у меня получилось', 'Больше всего я горжусь', 'Я хочу пожелать (кому и что)', 'О подарке я мечтаю такой', 'Мой вопрос тебе:'];
function versionB() {
  return `<div class="sheet let b">${head}
    ${PHR.map(p => `<div class="ph"><span>${p}</span><div class="bl first"></div><div class="bl"></div></div>`).join('')}
    <div class="row3 b">
      <div class="draw sq"><span>Рисунок для тебя</span></div>
      <div class="sig"><div class="ps"><b>P.S.</b><div class="bl"></div><div class="bl"></div><div class="bl"></div></div><div class="bl"></div><small>подпись</small><div class="bl dt">Декабрь 2026</div><div class="flk">${svg(160, 100, at(40, 6, 1.3, bird()) + snowflake(20, 30, 12) + snowflake(140, 70, 10))}</div></div>
    </div>
    ${adult(false)}
  </div>`;
}
const css = `
.let{padding:11mm 13mm 8mm}
.lh{display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid var(--ink);padding-bottom:2mm}.to{font-family:Dela;font-size:30px}.hands{font-family:'Marck Script';font-size:26px;margin-top:1mm}.hb{width:34mm}
.r1{display:flex;align-items:flex-end;gap:5mm;margin-top:6mm}.q{font-size:22px;font-weight:700}.bl{border-bottom:1.6px solid var(--ink);flex:1}.bl.big{height:14mm}
.num{font-family:Dela;font-size:30px;width:15mm;height:15mm;display:flex;align-items:center;justify-content:center}
.hint{font-size:12px;color:var(--soft);font-weight:400;margin-left:2mm}
.q2{font-size:22px;font-weight:700;margin-top:6mm}
.likes{display:flex;justify-content:space-between;margin-top:2mm}.it{display:flex;flex-direction:column;align-items:center;font-size:13px;font-weight:700;gap:1mm}
.row3{display:flex;gap:5mm;margin-top:6mm;flex:1;min-height:0}.draw{flex:1;border:2px solid var(--ink);border-radius:4mm;padding:3mm 4mm}.draw span,.palm span{font-weight:700;font-size:15px}
.palm{width:62mm;border:2px dashed var(--ink);border-radius:4mm;padding:3mm 4mm;display:flex;flex-direction:column}.palm small{font-size:11px;color:var(--soft)}
.cutl{border-top:1.6px dashed var(--ink);margin:6mm -13mm 0;position:relative}.cutl span{position:absolute;left:14mm;top:-2.6mm;background:#fff;padding:0 2mm;font-size:11px}
.ad{display:flex;gap:5mm;align-items:center;margin-top:4mm}.adt{flex:1;font-size:11.5px;line-height:1.45;color:var(--soft)}.adt b{color:var(--ink)}.fold{width:52mm}
.b .ph{margin-top:2.6mm}.b .ph span{font-size:16px;font-weight:700}.b .ph .bl{height:7.6mm}.b .ph .first{margin-top:-1mm}
.row3.b{flex:none;height:82mm;margin-top:5mm}.draw.sq{flex:none;width:80mm;height:80mm}.sig{flex:1;display:flex;flex-direction:column;justify-content:flex-start}.sig .bl{flex:none;height:10mm}.sig small{font-size:11px;color:var(--soft)}.sig .dt{font-weight:700;font-size:16px;display:flex;align-items:flex-end;margin-top:4mm;border:none}.flk{width:40mm;margin:2mm 0 0 auto}.ps b{font-size:16px}.ps .bl{flex:none;height:9mm}.ps{margin-bottom:4mm}
`;
GEN.blank = {css, build: (young) => [young ? versionA() : versionB()]};
})();
return {CSS, GEN, L};
})();
if (typeof module !== 'undefined') module.exports = PZ;
