// YARDIMCI FONKSIYONLAR VE BOZULMAYAN UST SIMGE DONUSTURUCU
const rnd = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

function formatMath(str) {
    let s = String(str);
    const parts = s.split('^');
    if (parts.length === 1) return s;
    let res = parts[0];
    for (let i = 1; i < parts.length; i++) {
        let p = parts[i];
        if (p.startsWith('(')) {
            const end = p.indexOf(')');
            if (end !== -1) {
                res += '<sup>' + p.slice(1, end) + '</sup>' + p.slice(end + 1);
                continue;
            }
        }
        let exp = '';
        let idx = 0;
        if (p[0] === '-') { exp += '-'; idx++; }
        while (idx < p.length && /[0-9a-zA-Z]/.test(p[idx])) {
            exp += p[idx];
            idx++;
        }
        res += '<sup>' + exp + '</sup>' + p.slice(idx);
    }
    return res;
}

function formatCanvasMath(str) {
    const supMap = {'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','-':'⁻','+':'⁺','x':'ˣ','y':'ʸ','n':'ⁿ','a':'ᵃ','b':'ᵇ'};
    return formatMath(str).split('<sup>').map((part, i) => {
        if (i === 0) return part;
        const [exp, rest] = part.split('</sup>');
        const unicodeExp = exp.split('').map(c => supMap[c] || c).join('');
        return unicodeExp + (rest || '');
    }).join('');
}

function makeQ(q, correctText, wrongArr, sol) {
    const fQ = formatMath(q);
    const fCorrect = formatMath(correctText);
    const all = [fCorrect, ...wrongArr.map(formatMath)];
    for (let i = all.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [all[i], all[j]] = [all[j], all[i]];
    }
    return { q: fQ, opts: all, ans: all.indexOf(fCorrect), sol: formatCanvasMath(sol) };
}
const topicsData = [
    {
        id: "d1-1", donem: "donem1", title: "1.1. Uslu ve Koklu Gosterimler",
        theory: `<h3>1.1. Uslu ve Koklu Ifadeler</h3><ul><li><strong>Uslu:</strong> a^x . a^y = a^(x+y) | a^x / a^y = a^(x-y) | (a^x)^y = a^(x.y) | a^-n = 1/a^n</li><li><strong>Koklu:</strong> Payda eslenikle carpilarak rasyonel yapilir.</li></ul>`,
        genQuestions: () => {
            const p1 = rnd(3, 6), p2 = rnd(2, 5), p3 = rnd(2, 4);
            const k3 = rnd(2, 5), k4 = rnd(2, 4), k5 = rnd(2, 5), x10 = rnd(3, 6);
            return [
                makeQ(`1) [Kolay] 2^${p1} . 2^${p2} / 2^${p3} isleminin sonucu kactir?`, `${2**(p1+p2-p3)}`, [`${2**(p1+p2)}`, `${2**(p1-p3)}`, `${2**(p1+p2+p3)}`], `Tabanlar ayni: 2^(${p1}+${p2}-${p3}) = 2^${p1+p2-p3} = ${2**(p1+p2-p3)}`),
                makeQ(`2) [Kolay] Kupkok(-27) + Karekok((-${k3})^2) isleminin sonucu kactir?`, `${-3 + k3}`, [`${-3 - k3}`, `${3 + k3}`, `${k3}`], `Kupkok(-27) = -3 ve Karekok((-${k3})^2) = ${k3}. Toplam = ${-3 + k3}`),
                makeQ(`3) [Kolay] Karekok(0,36) + Karekok(1,44) isleminin sonucu kactir?`, `1,8`, [`1,2`, `2,4`, `0,18`], `0,6 + 1,2 = 1,8`),
                makeQ(`4) [Kolay] 0,0000${k3}2 sayisinin bilimsel gosterimi hangisidir?`, `${k3},2 . 10^-5`, [`${k3}2 . 10^-6`, `${k3},2 . 10^-4`, `0,${k3}2 . 10^-4`], `Virgul 5 basamak saga kaydirilir: ${k3},2 . 10^-5`),
                makeQ(`5) [Orta] 3^-2 + 2^-3 isleminin sonucu kactir?`, `17/72`, [`5/18`, `1/17`, `13/72`], `1/9 + 1/8 = (8 + 9) / 72 = 17/72`),
                makeQ(`6) [Orta] Kok(${25*k4}) + Kok(${16*k4}) - Kok(${9*k4}) isleminin sonucu nedir?`, `6Kok(${k4})`, [`4Kok(${k4})`, `5Kok(${k4})`, `7Kok(${k4})`], `5Kok(${k4}) + 4Kok(${k4}) - 3Kok(${k4}) = 6Kok(${k4})`),
                makeQ(`7) [Orta] ${k5*6} / Kok(6) ifadesinin paydasi rasyonel yapilirsa sonuc ne olur?`, `${k5}Kok(6)`, [`${k5*6}Kok(6)`, `${k5+1}Kok(6)`, `Kok(6)`], `Pay ve payda Kok(6) ile carpilir: (${k5*6}Kok(6)) / 6 = ${k5}Kok(6)`),
                makeQ(`8) [Zor] 2^7 . 4^-2 / 8^-1 isleminin sonucu kactir?`, `64`, [`8`, `16`, `32`], `2^7 . 2^-4 / 2^-3 = 2^(7-4+3) = 2^6 = 64`),
                makeQ(`9) [Zor] (5^3)^4 . 25^-5 isleminin sonucu kactir?`, `25`, [`5`, `125`, `1`], `5^12 . 5^-10 = 5^2 = 25`),
                makeQ(`10) [Zor] 2^x = ${x10} ise 4^x + 2^(x+2) ifadesinin degeri kactir?`, `${x10*x10 + 4*x10}`, [`${x10*x10}`, `${x10*2 + 4}`, `${x10*x10 + 2*x10}`], `4^x = ${x10*x10} ve 2^(x+2) = 4.${x10} = ${4*x10}. Toplam = ${x10*x10 + 4*x10}`)
            ];
        }
    },
    {
        id: "d1-2", donem: "donem1", title: "1.2. Gercek Sayi Araliklari",
        theory: `<h3>1.2. Gercek Sayi Araliklari ve Kume Islemleri</h3><ul><li><strong>[a, b]:</strong> Uclar dahil | <strong>(a, b):</strong> Uclar haric</li><li><strong>Birlesim (U):</strong> Tum elemanlar | <strong>Kesisim:</strong> Ortak bolge</li></ul>`,
        genQuestions: () => {
            const a1 = -rnd(2, 5), b1 = rnd(2, 6);
            return [
                makeQ(`1) [Kolay] [${a1}, ${b1}) araliginda kac farkli tam sayi vardir?`, `${b1 - a1}`, [`${b1 - a1 + 1}`, `${b1 - a1 - 1}`, `${b1 + Math.abs(a1) + 2}`], `${a1} ile ${b1-1} arasi: (${b1-1}) - (${a1}) + 1 = ${b1 - a1} tam sayi.`),
                makeQ(`2) [Kolay] -1 < x <= 5 esitsizliginin aralik gosterimi hangisidir?`, `(-1, 5]`, [`[-1, 5)`, `(-1, 5)`, `[-1, 5]`], `-1 dahil degil '(', 5 dahil ']': (-1, 5]`),
                makeQ(`3) [Kolay] [${b1}, ${b1+6}) araligindaki en buyuk ve en kucuk tam sayinin toplami kactir?`, `${2*b1 + 5}`, [`${2*b1 + 6}`, `${2*b1 + 4}`, `${b1 + 6}`], `En kucuk ${b1}, en buyuk ${b1+5}. Toplam = ${2*b1 + 5}`),
                makeQ(`4) [Orta] A = (-2, 6] ve B = [3, 9) ise A kesisim B kumesi hangisidir?`, `[3, 6]`, [`(-2, 9)`, `[3, 6)`, `(3, 6]`], `Alt sinirlarin buyugu [3, ust sinirlarin kucugu 6]: [3, 6]`),
                makeQ(`5) [Orta] A = [-5, 4) ve B = (1, 8] ise A birlesim B kumesi hangisidir?`, `[-5, 8]`, [`(1, 4)`, `[-5, 8)`, `(-5, 8]`], `En kucuk sinirdan en buyuk sinira: [-5, 8]`),
                makeQ(`6) [Orta] (-Sonsuz, 4] kesisim [-2, +Sonsuz) araliginda kac tam sayi vardir?`, `7`, [`5`, `6`, `8`], `Kesisim [-2, 4] araligidir: -2, -1, 0, 1, 2, 3, 4 (7 tane).`),
                makeQ(`7) [Orta] A = (0, 6) ve B = [6, 10] ise A kesisim B kumesi hangisidir?`, `Bos kume`, [`{6}`, `[6]`, `(0, 10]`], `6 sayisi A'da acik, B'de kapali oldugu icin ortak eleman yoktur.`),
                makeQ(`8) [Zor] A = [-3, 7] ve B = [2, 10] olduguna gore A fark B kumesi nedir?`, `[-3, 2)`, [`[-3, 2]`, `(7, 10]`, `[7, 10]`], `2 sayisi B'ye dahil oldugu icin cikarilir ve acik kalir: [-3, 2)`),
                makeQ(`9) [Zor] A = (-4, 5) araliginin tumleyeni (A') hangisidir?`, `(-Sonsuz, -4] U [5, +Sonsuz)`, [`(-Sonsuz, -4) U (5, +Sonsuz)`, `[-4, 5]`, `R - {4, 5}`], `Acik uclar tumleyende kapaliya doner: (-Sonsuz, -4] U [5, +Sonsuz)`),
                makeQ(`10) [Zor] x eleman (-3, 4] olmak uzere 2x + 1 ifadesinin en buyuk tam sayi degeri kactir?`, `9`, [`7`, `8`, `10`], `x <= 4 => 2x <= 8 => 2x + 1 <= 9 (En buyuk 9).`)
            ];
        }
    },
    {
        id: "d1-3", donem: "donem1", title: "1.3 & 1.4. Sayi Kumeleri ve Ozdeslikler",
        theory: `<h3>1.3 & 1.4. Sayi Kumeleri ve Ozdeslikler</h3><ul><li><strong>Kumeler:</strong> N alt kume Z alt kume Q alt kume R</li><li><strong>Ozdeslikler:</strong> a^2 - b^2 = (a - b)(a + b) | (a +- b)^2 = a^2 +- 2ab + b^2</li></ul>`,
        genQuestions: () => {
            const k1 = rnd(4, 9), top = rnd(8, 12), fark = rnd(3, 6), a2 = rnd(52, 68), b2 = rnd(32, 48);
            return [
                makeQ(`1) [Kolay] Asagidakilerden hangisi irrasyonel sayidir?`, `Kok(13)`, [`Kok(36)`, `0,75`, `2,4 devirli`], `Kok(13) kok disina tam cikamadigi icin irrasyoneldir.`),
                makeQ(`2) [Kolay] x^2 - ${k1*k1} ifadesinin carpanlarina ayrilmis hali hangisidir?`, `(x - ${k1})(x + ${k1})`, [`(x - ${k1})^2`, `(x + ${k1})^2`, `x(x - ${k1})`], `Iki kare farki: x^2 - ${k1}^2 = (x - ${k1})(x + ${k1})`),
                makeQ(`3) [Kolay] ${a2}^2 - ${b2}^2 isleminin sonucu kactir?`, `${(a2-b2)*(a2+b2)}`, [`${(a2-b2)*10}`, `${a2+b2}`, `${a2-b2}`], `(${a2} - ${b2})(${a2} + ${b2}) = ${a2-b2} . ${a2+b2} = ${(a2-b2)*(a2+b2)}`),
                makeQ(`4) [Orta] 0,4 (4 devirli) sayisinin rasyonel karsiligi nedir?`, `4/9`, [`4/10`, `2/5`, `4/99`], `Devreden rakam kadar 9 paydaya yazilir: 4/9`),
                makeQ(`5) [Orta] (2x - 3)^2 ozdesliginin acilimi hangisidir?`, `4x^2 - 12x + 9`, [`4x^2 - 9`, `4x^2 - 6x + 9`, `2x^2 - 12x + 9`], `(2x)^2 - 2.(2x).3 + 3^2 = 4x^2 - 12x + 9`),
                makeQ(`6) [Orta] a + b = ${top} ve a^2 - b^2 = ${top*fark} ise a - b kactir?`, `${fark}`, [`${fark+1}`, `${fark-1}`, `${top}`], `a^2 - b^2 = (a - b)(a + b) => ${top*fark} = (a - b).${top} => a - b = ${fark}`),
                makeQ(`7) [Orta] x + y = 12 (x, y pozitif tam sayi) ise x . y carpimi en cok kactir?`, `36`, [`27`, `32`, `35`], `Sayilar en yakin (6 ve 6) secilir: 6 . 6 = 36`),
                makeQ(`8) [Zor] x + (1/x) = 4 olduguna gore x^2 + (1/x^2) degeri kactir?`, `14`, [`12`, `16`, `18`], `Karesi alinirsa: x^2 + 2 + 1/x^2 = 16 => x^2 + 1/x^2 = 14`),
                makeQ(`9) [Zor] (3x + 2y)^2 - (3x - 2y)^2 isleminin en sade hali nedir?`, `24xy`, [`12xy`, `6xy`, `18x^2`], `(A - B)(A + B) = (4y)(6x) = 24xy`),
                makeQ(`10) [Zor] a - b = 5 ve a . b = 6 olduguna gore a^2 + b^2 kactir?`, `37`, [`13`, `25`, `31`], `a^2 + b^2 = (a - b)^2 + 2ab = 25 + 12 = 37`)
            ];
        }
    },
    {
        id: "d1-4", donem: "donem1", title: "2.1 & 2.2. Dogrusal ve Mutlak Deger Fonksiyonlari",
        theory: `<h3>2.1 & 2.2. Dogrusal ve Mutlak Deger Fonksiyonlari</h3><ul><li><strong>Dogrusal:</strong> f(x) = ax + b (a > 0 artan, a < 0 azalan).</li><li><strong>Mutlak Deger:</strong> f(x) = |ax + b| goruntu kumesi [0, +Sonsuz).</li></ul>`,
        genQuestions: () => {
            const a1 = rnd(2, 5), b1 = rnd(3, 9), x1 = rnd(2, 6), k5 = rnd(2, 6);
            return [
                makeQ(`1) [Kolay] f(x) = ${a1}x - ${b1} fonksiyonu icin f(${x1}) kactir?`, `${a1*x1 - b1}`, [`${a1*x1 + b1}`, `${a1*x1}`, `${b1}`], `f(${x1}) = ${a1}.${x1} - ${b1} = ${a1*x1 - b1}`),
                makeQ(`2) [Kolay] f(x) = |2x - 9| fonksiyonu icin f(2) degeri kactir?`, `5`, [`-5`, `13`, `-13`], `|2.2 - 9| = |-5| = 5`),
                makeQ(`3) [Kolay] Asagidaki dogrusal fonksiyonlardan hangisi azalandir?`, `f(x) = -4x + 1`, [`f(x) = 2x - 5`, `f(x) = x + 3`, `f(x) = 0,5x`], `Egimi (x katsayisi) negatif olan -4x + 1 azalandir.`),
                makeQ(`4) [Kolay] |3x + 1| = -4 denkleminin cozum kumesi nedir?`, `Bos kume`, [`{1}`, `{-1}`, `Tum reel sayilar`], `Mutlak deger negatif olamaz: Bos kume`),
                makeQ(`5) [Orta] |x - ${k5}| = 5 denklemini saglayan x degerlerinin toplami kactir?`, `${2*k5}`, [`${k5}`, `10`, `0`], `x1 = ${k5+5} ve x2 = ${k5-5}. Toplam = ${2*k5}`),
                makeQ(`6) [Orta] A(1, 3) ve B(3, 11) noktalarindan gecen dogrunun egimi kactir?`, `4`, [`2`, `3`, `8`], `m = (11 - 3) / (3 - 1) = 8 / 2 = 4`),
                makeQ(`7) [Orta] f(x) = |x - 3| + ${k5} fonksiyonunun en kucuk degeri kactir?`, `${k5}`, [`0`, `3`, `${k5+3}`], `Mutlak deger en az 0 olur: 0 + ${k5} = ${k5}`),
                makeQ(`8) [Zor] f(x) dogrusal fonksiyonunda f(2) = 7 ve f(5) = 16 ise f(6) kactir?`, `19`, [`18`, `20`, `21`], `Egim = (16 - 7)/(5 - 2) = 3. f(6) = 16 + 3 = 19`),
                makeQ(`9) [Zor] x < 2 olmak uzere |x - 2| + |x - 5| ifadesinin esiti nedir?`, `7 - 2x`, [`2x - 7`, `3`, `-3`], `Ikisi de negatif cikar: (-x + 2) + (-x + 5) = 7 - 2x`),
                makeQ(`10) [Zor] f(x) = 4x - 12 dogrusunun eksenlerle olusturdugu ucgenin alani kac br^2 dir?`, `18`, [`12`, `24`, `36`], `x=3 ve y=-12 noktalarinda keser. Alan = (3 . 12) / 2 = 18`)
            ];
        }
    },
    {
        id: "d1-5", donem: "donem1", title: "2.3 & 3.1. Denklem Problemleri ve Ucgen",
        theory: `<h3>2.3 & 3.1. Denklem Problemleri ve Ucgende Aci-Kenar</h3><ul><li><strong>Esitsizlik:</strong> Negatif sayiya bolumde yon degisir.</li><li><strong>Ucgen Esitsizligi:</strong> |b - c| < a < b + c | Ic acilar 180 derece.</li></ul>`,
        genQuestions: () => {
            const boy = rnd(15, 25), uzama = rnd(3, 5), ay = rnd(6, 10), k4 = rnd(4, 7), k5 = rnd(8, 12);
            return [
                makeQ(`1) [Kolay] Boyu ${boy} cm olan fidan her ay ${uzama} cm uzuyor. Kacinci ayda ${boy + uzama*ay} cm olur?`, `${ay}`, [`${ay-1}`, `${ay+1}`, `${ay+2}`], `${boy} + ${uzama}x = ${boy + uzama*ay} => x = ${ay}`),
                makeQ(`2) [Kolay] Ic acilari 55 ve 75 derece olan ucgenin 3. ic acisi kac derecedir?`, `50`, [`40`, `60`, `65`], `180 - (55 + 75) = 50 derece`),
                makeQ(`3) [Kolay] Tepe acisi 46 derece olan ikizkenar ucgenin taban acisi kac derecedir?`, `67`, [`64`, `72`, `77`], `(180 - 46) / 2 = 67 derece`),
                makeQ(`4) [Orta] Kenarlari ${k4} cm ve ${k5} cm olan ucgenin 3. kenari kac tam sayi degeri alir?`, `${2*k4 - 1}`, [`${2*k4}`, `${2*k4 + 1}`, `${k5 - k4}`], `${k5 - k4} < x < ${k5 + k4} => ${2*k4 - 1} deger.`),
                makeQ(`5) [Orta] A tarifesi 30 TL + 2 TL/dk; B tarifesi 10 TL + 4 TL/dk. Kac dk da esitlenir?`, `10`, [`8`, `12`, `15`], `30 + 2x = 10 + 4x => 2x = 20 => x = 10 dk`),
                makeQ(`6) [Orta] ABC ucgeninde m(A) = 85 ve m(B) = 35 ise kenar siralamasi hangisidir?`, `a > c > b`, [`a > b > c`, `c > a > b`, `b > c > a`], `m(C) = 60 oldugundan 85 > 60 > 35 => a > c > b`),
                makeQ(`7) [Orta] (x/3) + (x/4) = 14 denkleminin koku kactir?`, `24`, [`12`, `18`, `36`], `7x / 12 = 14 => x = 24`),
                makeQ(`8) [Zor] -4x + 12 <= 28 esitsizliginin cozum araligi nedir?`, `x >= -4`, [`x <= -4`, `x >= 4`, `x <= 4`], `-4x <= 16 => -4 e bolunurse yon degisir: x >= -4`),
                makeQ(`9) [Zor] Cevresi 20 cm olan ucgenin en uzun kenari en fazla kac tam sayi degeri alir?`, `9`, [`8`, `10`, `11`], `x < Cevre / 2 => x < 10 => en cok 9 cm.`),
                makeQ(`10) [Zor] Ikizkenar bir ucgenin iki kenari 4 cm ve 9 cm ise cevresi kac cm dir?`, `22`, [`17`, `17 veya 22`, `13`], `4-4-9 ucgen olmaz. Kenarlar 9-9-4 => Cevre = 22 cm.`)
            ];
        }
    },
    {
        id: "d2-1", donem: "donem2", title: "4.1 & 4.2. Donusumler, Eslik ve Benzerlik",
        theory: `<h3>4.1 & 4.2. Donusumler, Eslik ve Benzerlik</h3><ul><li><strong>Yansima:</strong> x ekseni (x, -y) | y ekseni (-x, y) | Orijin (-x, -y)</li><li><strong>Benzerlik Orani k:</strong> Cevreler orani k, Alanlar orani k^2.</li></ul>`,
        genQuestions: () => {
            const x1 = rnd(2, 7), y1 = rnd(2, 7), p = rnd(2, 4), q = p + rnd(1, 3);
            return [
                makeQ(`1) [Kolay] A(${x1}, ${y1}) noktasinin x eksenine gore yansimasi nedir?`, `(${x1}, -${y1})`, [`(-${x1}, ${y1})`, `(-${x1}, -${y1})`, `(${y1}, ${x1})`], `x eksenine gore yansimada y isaret degistirir: (${x1}, -${y1})`),
                makeQ(`2) [Kolay] B(-${x1}, ${y1}) noktasinin y eksenine gore yansimasi nedir?`, `(${x1}, ${y1})`, [`(-${x1}, -${y1})`, `(${x1}, -${y1})`, `(${y1}, -${x1})`], `y eksenine gore yansimada x isaret degistirir: (${x1}, ${y1})`),
                makeQ(`3) [Kolay] Benzerlik orani ${p}/${q} olan iki ucgenin cevreleri orani kactir?`, `${p}/${q}`, [`${p*p}/${q*q}`, `${q}/${p}`, `1`], `Cevreler orani benzerlik oranina esittir: ${p}/${q}`),
                makeQ(`4) [Kolay] C(1, 2) noktasi 4 birim saga otelenirse koordinati ne olur?`, `(5, 2)`, [`(1, 6)`, `(-3, 2)`, `(5, 6)`], `x koordinatina 4 eklenir: (1 + 4, 2) = (5, 2)`),
                makeQ(`5) [Orta] Benzerlik orani ${p}/${q} olan iki ucgenin alanlari orani kactir?`, `${p*p}/${q*q}`, [`${p}/${q}`, `${p*2}/${q*2}`, `${q*q}/${p*p}`], `Alanlar orani k^2 = (${p}/${q})^2 = ${p*p}/${q*q}`),
                makeQ(`6) [Orta] F(2, 7) noktasinin orijin etrafinda pozitif yonde 90 derece donmus hali nedir?`, `(-7, 2)`, [`(7, -2)`, `(-2, -7)`, `(7, 2)`], `+90 donme kurali (x, y) -> (-y, x) => (-7, 2)`),
                makeQ(`7) [Orta] Alanlari orani 16/25 olan benzer ucgenlerin benzerlik orani nedir?`, `4/5`, [`16/25`, `2/5`, `8/12,5`], `Kok(16/25) = 4/5`),
                makeQ(`8) [Zor] K(4, -1) noktasi once x eksenine gore yansitilip sonra 3 birim sola otelenirse ne olur?`, `(1, 1)`, [`(7, 1)`, `(1, -1)`, `(7, -1)`], `x simetri: (4, 1) -> 3 sola: (4 - 3, 1) = (1, 1)`),
                makeQ(`9) [Zor] ABC ~ DEF ve oran 2/3 tur. Alan(DEF) - Alan(ABC) = 20 ise Alan(ABC) kactir?`, `16`, [`12`, `20`, `36`], `Alanlar 4k ve 9k. 9k - 4k = 20 => k = 4. Alan(ABC) = 4 . 4 = 16`),
                makeQ(`10) [Zor] ABC ~ BCA olduguna gore ABC ucgeni kesinlikle nasil bir ucgendir?`, `Eskenar ucgen`, [`Dik ucgen`, `Cesitkenar`, `Genis acili`], `Tum kenarlar birbirine orantili ve esit cikar: Eskenar ucgen.`)
            ];
        }
    },
    {
        id: "d2-2", donem: "donem2", title: "4.3, 4.4 & 4.5. Tales, Oklid, Pisagor",
        theory: `<h3>4.3, 4.4 & 4.5. Temel Oranti, Pisagor ve Oklid</h3><ul><li><strong>Pisagor:</strong> a^2 + b^2 = c^2 (3-4-5, 5-12-13, 8-15-17)</li><li><strong>Oklid:</strong> h^2 = p . k | b^2 = p . a</li></ul>`,
        genQuestions: () => {
            const k1 = rnd(1, 3), g = rnd(2, 4);
            return [
                makeQ(`1) [Kolay] Dik kenarlari ${5*k1} cm ve ${12*k1} cm olan dik ucgenin hipotenusu kac cm dir?`, `${13*k1}`, [`${14*k1}`, `${15*k1}`, `${17*k1}`], `5-12-13 ucgeninin ${k1} kati = ${13*k1} cm`),
                makeQ(`2) [Kolay] Boyu 1,5 m olan cocugun golgesi ${g} m iken golgesi ${g*4} m olan agacin boyu kac m dir?`, `6`, [`4`, `5`, `8`], `Golge 4 kat oldugu icin boy da 4 kattir: 1,5 . 4 = 6 m`),
                makeQ(`3) [Kolay] Hipotenuse ait yuksekligin ayirdigi parcalar 2 cm ve 8 cm ise yukseklik kac cm dir?`, `4`, [`3`, `5`, `6`], `Oklid: h^2 = 2 . 8 = 16 => h = 4 cm`),
                makeQ(`4) [Kolay] 1/1000 olcekli planda 4 cm gorunen duvarin gercek uzunlugu kac metredir?`, `40`, [`4`, `400`, `4000`], `4 . 1000 = 4000 cm = 40 m`),
                makeQ(`5) [Orta] ABC ucgeninde DE // BC, |AD| = 4, |DB| = 6 ve |AE| = 6 ise |EC| kac cm dir?`, `9`, [`8`, `10`, `12`], `4 / 6 = 6 / |EC| => 4|EC| = 36 => |EC| = 9 cm`),
                makeQ(`6) [Orta] Kelebek benzerliginde ust kol 3, alt kol 5 ve ust taban 6 cm ise alt taban kac cm dir?`, `10`, [`8`, `9`, `12`], `3 / 5 = 6 / Alt Taban => Alt Taban = 10 cm`),
                makeQ(`7) [Orta] 30-60-90 dik ucgeninde 30 derecenin karsisi 5 cm ise 60 derecenin karsisi kac cm dir?`, `5Kok(3)`, [`5`, `5Kok(2)`, `10`], `60 karsisi 30 karsisinn Kok(3) katidir: 5Kok(3) cm`),
                makeQ(`8) [Zor] DE // BC olan ABC ucgeninde |AD| = x, |DB| = x + 2, |DE| = 4 ve |BC| = 10 ise x kactir?`, `4`, [`2`, `3`, `5`], `x / (2x + 2) = 4 / 10 => 10x = 8x + 8 => x = 4`),
                makeQ(`9) [Zor] 1,8 m boyundaki Ali lambadan 4 m uzaktayken golgesi 2 m oluyor. Direk kac m dir?`, `5,4`, [`3,6`, `4,5`, `6,0`], `2 / (2 + 4) = 1,8 / Direk => 1/3 = 1,8 / Direk => 5,4 m`),
                makeQ(`10) [Zor] Dik kenar b = 6 cm ve hipotenus uzerindeki izdusumu p = 4 cm ise hipotenus kac cm dir?`, `9`, [`8`, `10`, `12`], `Oklid: b^2 = p . a => 36 = 4 . a => a = 9 cm`)
            ];
        }
    },
    {
        id: "d2-3", donem: "donem2", title: "5.1, 5.2 & 5.3. Algoritma ve Mantik",
        theory: `<h3>5.1, 5.2 & 5.3. Algoritmalar ve Mantik</h3><ul><li><strong>Baglaclar:</strong> 1 VE 1 = 1 | 0 VEYA 0 = 0 | 1 ISE 0 = 0</li><li><strong>Niceleyiciler:</strong> Her degili Bazi; Bazi degili Her.</li></ul>`,
        genQuestions: () => {
            const x3 = rnd(4, 9);
            return [
                makeQ(`1) [Kolay] Akis semalarinda 'Basla' ve 'Bitir' komutlari hangi sekile yazilir?`, `Elips`, [`Dikdortgen`, `Ucgen`, `Eskenar dortgen`], `Basla ve Bitir adimlari Elips ile gosterilir.`),
                makeQ(`2) [Kolay] Kosullu onermede (p => q) sonucun 0 oldugu tek durum hangisidir?`, `1 => 0`, [`0 => 0`, `0 => 1`, `1 => 1`], `Sadece 1 => 0 durumu 0 olur.`),
                makeQ(`3) [Kolay] 'x = ${x3}', 'y = x + 3', 'Yazdir y' algoritmasi ekrana ne yazar?`, `${x3 + 3}`, [`${x3}`, `3`, `${x3*3}`], `y = ${x3} + 3 = ${x3 + 3}`),
                makeQ(`4) [Kolay] Evrensel niceleyicinin anlami nedir?`, `Her / Butun`, [`Bazi / En az bir`, `Elemanidir`, `Bos kume`], `Evrensel niceleyici Her / Butun anlamina gelir.`),
                makeQ(`5) [Orta] (1 VE 0) VEYA (1 ISE 1) bilesik onermesinin dogruluk degeri kactir?`, `1`, [`0`, `p`, `q`], `0 VEYA 1 = 1`),
                makeQ(`6) [Orta] 'Bazi x tam sayilari icin x + 3 = 7' onermesinin degili hangisidir?`, `Her x tam sayisi icin x + 3 != 7`, [`Bazi x icin x + 3 != 7`, `Her x icin x + 3 = 7`, `Bazi x icin x = 7`], `Bazi degili Her, '=' degili '!=' olur.`),
                makeQ(`7) [Orta] 'x % 3 == 0 VE x % 5 == 0' algoritmik kosulu hangi sayilari secer?`, `Hem 3'e hem 5'e (15'e) bolunenleri`, [`3 veya 5'e bolunenleri`, `Sadece 3'e bolunenleri`, `15'ten kucukleri`], `VE baglaci ikisinin de saglanmasini (15'in kati) ister.`),
                makeQ(`8) [Zor] p => q = 0 olduguna gore (p VE q') VEYA q onermesinin dogruluk degeri nedir?`, `1`, [`0`, `p'`, `q`], `p=1, q=0 => (1 VE 1) VEYA 0 = 1`),
                makeQ(`9) [Zor] 'Toplam = 0, i = 1; i <= 4 iken Toplam = Toplam + i, i = i + 1' dongusu sonunda Toplam kactir?`, `10`, [`6`, `15`, `4`], `1 + 2 + 3 + 4 = 10`),
                makeQ(`10) [Zor] 'DEGIL (p VE q)' kosulu yazilimda hangi ifadeye denktir?`, `(DEGIL p) VEYA (DEGIL q)`, [`(DEGIL p) VE (DEGIL q)`, `p VEYA q`, `p ISE q`], `De Morgan kurali: VE'nin degili VEYA olur.`)
            ];
        }
    },
    {
        id: "d2-4", donem: "donem2", title: "6.1 & 6.2. Veri Dagilimlari ve Istatistik",
        theory: `<h3>6.1 & 6.2. Merkezi Egilim ve Yayilim Olculeri</h3><ul><li><strong>Ortalama:</strong> Toplam / Adet | <strong>Medyan:</strong> Ortadaki deger | <strong>Mod:</strong> En cok tekrar eden | <strong>Ranj:</strong> Max - Min</li></ul>`,
        genQuestions: () => {
            const mod = rnd(4, 9);
            return [
                makeQ(`1) [Kolay] 4, 6, 8, 10, 12 veri grubunun aritmetik ortalamasi kactir?`, `8`, [`7`, `9`, `10`], `(4 + 6 + 8 + 10 + 12) / 5 = 40 / 5 = 8`),
                makeQ(`2) [Kolay] 3, ${mod}, ${mod}, 8, ${mod}, 11 veri grubunun modu (tepe degeri) kactir?`, `${mod}`, [`3`, `8`, `11`], `En cok tekrar eden sayi ${mod} dir.`),
                makeQ(`3) [Kolay] 15, 4, 22, 9, 30 veri grubunun acikligi (ranji) kactir?`, `26`, [`15`, `22`, `30`], `En buyuk (30) - En kucuk (4) = 26`),
                makeQ(`4) [Kolay] Aykiri (cok buyuk) bir deger eklendiginde en cok hangisi artar?`, `Aritmetik ortalama`, [`Mod`, `Medyan`, `Alt ceyrek`], `Aritmetik ortalama uc degerlerden en cok etkilenen olcudur.`),
                makeQ(`5) [Orta] 4, 6, 8, 10, 12, 16 cift sayili veri grubunun medyani kactir?`, `9`, [`8`, `10`, `9,3`], `Ortadaki iki terimin ortalamasi: (8 + 10) / 2 = 9`),
                makeQ(`6) [Orta] 5 sayinin ortalamasi 14 tur. Gruba 26 eklenirse yeni ortalama kac olur?`, `16`, [`15`, `17`, `18`], `(5.14 + 26) / 6 = 96 / 6 = 16`),
                makeQ(`7) [Orta] A sinifinin standart sapmasi 4, B sinifinin 15 ise hangi sinif daha istikrarlidir?`, `A sinifi`, [`B sinifi`, `Aynidir`, `Yorum yapilamaz`], `Standart sapmasi kucuk olan grup daha homojen ve istikrarlidir.`),
                makeQ(`8) [Zor] 2, 4, 6, 8, 10, 12, 14 grubunun ceyrekler acikligi (Q3 - Q1) kactir?`, `8`, [`4`, `6`, `12`], `Q3 = 12, Q1 = 4 => 12 - 4 = 8`),
                makeQ(`9) [Zor] Daire grafiginde %25 lik dilimi gosteren merkez aci kac derecedir?`, `90`, [`45`, `60`, `120`], `360 . 0,25 = 90 derece`),
                makeQ(`10) [Zor] 3, 5, 6, 8, 9, 95 veri grubunda merkezi egilimi en dogru hangisi temsil eder?`, `Medyan (Ortanca)`, [`Ortalama`, `Aciklik`, `Standart sapma`], `95 aykiri deger oldugu icin Medyan en guvenilir olcudur.`)
            ];
        }
    },
    {
        id: "d2-5", donem: "donem2", title: "7.1 & 7.2. Deneysel ve Teorik Olasilik",
        theory: `<h3>7.1 & 7.2. Deneysel ve Teorik Olasilik</h3><ul><li><strong>Olasilik:</strong> P(A) = Istenen Durum / Tum Durumlar (0 <= P(A) <= 1) | P(A) + P(A') = 1</li></ul>`,
        genQuestions: () => {
            const k = rnd(3, 7), m = rnd(4, 8);
            return [
                makeQ(`1) [Kolay] Hilesiz bir zar atildiginda ust yuze 4 ten buyuk sayi gelme olasiligi kactir?`, `1/3`, [`1/6`, `1/2`, `2/3`], `{5, 6} -> 2/6 = 1/3`),
                makeQ(`2) [Kolay] Madeni para 50 kez atildiginda 28 kez yazi geliyorsa yazi gelme deneysel olasiligi nedir?`, `14/25`, [`1/2`, `11/25`, `28/22`], `28 / 50 = 14/25`),
                makeQ(`3) [Kolay] Bir olayin gerceklesme olasiligi 4/9 ise gerceklesmeme olasiligi kactir?`, `5/9`, [`4/9`, `1`, `5/4`], `1 - 4/9 = 5/9`),
                makeQ(`4) [Kolay] ${k} kirmizi, ${m} mavi top bulunan torbadan kirmizi cekme olasiligi nedir?`, `${k}/${k+m}`, [`${k}/${m}`, `${m}/${k+m}`, `1/${k}`], `Kirmizi / Toplam = ${k}/${k+m}`),
                makeQ(`5) [Orta] Iki madeni para birlikte atildiginda en az birinin tura gelme olasiligi kactir?`, `3/4`, [`1/4`, `1/2`, `1`], `{TT, TY, YT} -> 3/4`),
                makeQ(`6) [Orta] 'MATEMATIK' kelimesinin harfleri arasindan secilen kartin 'A' olma olasiligi nedir?`, `2/9`, [`1/9`, `1/3`, `2/7`], `9 harfte 2 tane A var: 2/9`),
                makeQ(`7) [Orta] Deneme sayisi 10 dan 10.000 e cikarildiginda deneysel olasilik neye yaklasir?`, `Teorik olasilik degerine`, [`0 a`, `1 e`, `Sonsuza`], `Buyuk Sayilar Yasasi geregi teorik olasiliga yaklasir.`),
                makeQ(`8) [Zor] Iki zar birlikte atildiginda ust yuze gelen sayilarin toplaminin 9 olma olasiligi kactir?`, `1/9`, [`1/12`, `5/36`, `1/6`], `(3,6), (4,5), (5,4), (6,3) -> 4/36 = 1/9`),
                makeQ(`9) [Zor] 24 kisilik sinifta kizlar erkeklerin 2 katidir. Secilen ogrencinin erkek olma olasiligi nedir?`, `1/3`, [`1/2`, `2/3`, `1/4`], `Erkek = 8, Kiz = 16 -> 8/24 = 1/3`),
                makeQ(`10) [Zor] 4 sari ve x lacivert top olan torbadan sari cekme olasiligi 1/4 ise x kactir?`, `12`, [`8`, `10`, `16`], `4 / (4 + x) = 1/4 => 4 + x = 16 => x = 12`)
            ];
        }
    }
];
// SEKME GECISLERI
function showTab(tabId, btn) {
    document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(el => el.classList.remove('active'));
    document.getElementById(tabId).classList.add('active');
    btn.classList.add('active');
}

// DONEM KONULARINI VE DINAMIK TESTLERI YUKLEME
let currentScores = {};
let activeQuestions = {};

function initTopics(donemKey, selectorId, contentId) {
    const selector = document.getElementById(selectorId);
    if (!selector) return;
    selector.innerHTML = '';
    const list = topicsData.filter(t => t.donem === donemKey);
    list.forEach((topic, index) => {
        const btn = document.createElement('button');
        btn.className = 'topic-btn' + (index === 0 ? ' active' : '');
        btn.textContent = topic.title;
        btn.onclick = () => {
            selector.querySelectorAll('.topic-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderTopicContent(topic, contentId);
        };
        selector.appendChild(btn);
    });
    if (list.length > 0) renderTopicContent(list[0], contentId);
}

function renderTopicContent(topic, contentId) {
    const container = document.getElementById(contentId);
    const quizKey = topic.id;
    const generatedQs = topic.genQuestions();
    activeQuestions[quizKey] = generatedQs;
    currentScores[quizKey] = { correct: 0, answered: new Set() };

    let questionsHTML = generatedQs.map((qObj, qIdx) => {
        const canvasId = `canvas-${quizKey}-${qIdx}`;
        const optsHTML = qObj.opts.map((opt, oIdx) => 
            `<button class="opt-btn" onclick="checkAnswer('${quizKey}', ${qIdx}, ${oIdx}, ${qObj.ans}, this)">${String.fromCharCode(65 + oIdx)}) ${opt}</button>`
        ).join('');

        return `
            <div class="question-wrapper" id="q-${quizKey}-${qIdx}">
                <div class="question-left">
                    <p>${qObj.q}</p>
                    <div class="options">${optsHTML}</div>
                </div>
                <div class="scratchpad-box">
                    <div class="pad-toolbar">
                        <span class="pad-title">Islem Alani</span>
                        <div class="pad-tools">
                            <button type="button" class="tool-btn active-tool" id="pen-${canvasId}" onclick="setTool('${canvasId}', 'pen')">Kalem</button>
                            <button type="button" class="tool-btn" id="eraser-${canvasId}" onclick="setTool('${canvasId}', 'eraser')">Silgi</button>
                            <button type="button" class="tool-btn clear-pad" onclick="clearCanvas('${canvasId}')">Temizle</button>
                        </div>
                    </div>
                    <canvas id="${canvasId}" class="scratch-canvas"></canvas>
                </div>
            </div>
        `;
    }).join('');

    container.innerHTML = `
        <div class="theory-card">${formatMath(topic.theory)}</div>
        <div class="quiz-section">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:15px;">
                <h3 style="margin:0;">Dinamik Test (Her Yenilemede Yeni Rakamlar!)</h3>
                <button class="action-btn" onclick="renderTopicContent(topicsData.find(t=>t.id==='${quizKey}'), '${contentId}')">Sorulari Yenile</button>
            </div>
            ${questionsHTML}
            <div class="score-bar" id="score-${quizKey}">Dogru Sayisi: 0 / 10</div>
        </div>
    `;

    generatedQs.forEach((_, qIdx) => setupCanvas(`canvas-${quizKey}-${qIdx}`));
}
// CIZIM TAHTASI + YANLISTA COZUM YAZDIRMA
const canvasStates = {};

function setupCanvas(canvasId) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width || 340;
    canvas.height = rect.height || 180;
    canvasStates[canvasId] = { drawing: false, mode: 'pen' };

    const getCoords = (e) => {
        const r = canvas.getBoundingClientRect();
        const cx = e.touches ? e.touches[0].clientX : e.clientX;
        const cy = e.touches ? e.touches[0].clientY : e.clientY;
        return { x: (cx - r.left) * (canvas.width / r.width), y: (cy - r.top) * (canvas.height / r.height) };
    };

    const startDraw = (e) => {
        canvasStates[canvasId].drawing = true;
        const pos = getCoords(e);
        ctx.beginPath();
        ctx.moveTo(pos.x, pos.y);
    };

    const draw = (e) => {
        if (!canvasStates[canvasId].drawing) return;
        const pos = getCoords(e);
        if (canvasStates[canvasId].mode === 'pen') {
            ctx.globalCompositeOperation = 'source-over';
            ctx.strokeStyle = '#38bdf8';
            ctx.lineWidth = 2.5;
            ctx.lineCap = 'round';
        } else {
            ctx.globalCompositeOperation = 'destination-out';
            ctx.lineWidth = 18;
            ctx.lineCap = 'round';
        }
        ctx.lineTo(pos.x, pos.y);
        ctx.stroke();
    };

    const stopDraw = () => { canvasStates[canvasId].drawing = false; ctx.closePath(); };

    canvas.addEventListener('mousedown', startDraw);
    canvas.addEventListener('mousemove', draw);
    canvas.addEventListener('mouseup', stopDraw);
    canvas.addEventListener('mouseleave', stopDraw);
    canvas.addEventListener('touchstart', (e) => { e.preventDefault(); startDraw(e); }, { passive: false });
    canvas.addEventListener('touchmove', (e) => { e.preventDefault(); draw(e); }, { passive: false });
    canvas.addEventListener('touchend', stopDraw);
}

function writeSolutionOnCanvas(canvasId, solutionText) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 13px Segoe UI, sans-serif';
    ctx.fillText('Dogru Cozum:', 10, 22);
    ctx.fillStyle = '#4ade80';
    ctx.font = '13px Segoe UI, sans-serif';

    const words = solutionText.split(' ');
    let line = '', y = 44;
    const maxWidth = canvas.width - 20;
    for (let i = 0; i < words.length; i++) {
        const testLine = line + words[i] + ' ';
        if (ctx.measureText(testLine).width > maxWidth && i > 0) {
            ctx.fillText(line, 10, y);
            line = words[i] + ' ';
            y += 20;
        } else {
            line = testLine;
        }
    }
    ctx.fillText(line, 10, y);
}

function setTool(canvasId, mode) {
    if (!canvasStates[canvasId]) return;
    canvasStates[canvasId].mode = mode;
    document.getElementById(`pen-${canvasId}`).classList.toggle('active-tool', mode === 'pen');
    document.getElementById(`eraser-${canvasId}`).classList.toggle('active-tool', mode === 'eraser');
}

function clearCanvas(canvasId) {
    const canvas = document.getElementById(canvasId);
    if (canvas) canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height);
}

function checkAnswer(quizKey, qIdx, selectedIdx, correctIdx, btnEl) {
    const state = currentScores[quizKey];
    if (state.answered.has(qIdx)) return;
    state.answered.add(qIdx);
    const card = document.getElementById(`q-${quizKey}-${qIdx}`);
    const buttons = card.querySelectorAll('.opt-btn');
    const qObj = activeQuestions[quizKey][qIdx];

    if (selectedIdx === correctIdx) {
        btnEl.classList.add('correct');
        state.correct++;
    } else {
        btnEl.classList.add('wrong');
        buttons[correctIdx].classList.add('correct');
        writeSolutionOnCanvas(`canvas-${quizKey}-${qIdx}`, qObj.sol);
    }
    document.getElementById(`score-${quizKey}`).textContent = `Dogru Sayisi: ${state.correct} / 10`;
}
// CARPIM TABLOSU (1-20)
function initMultTable() {
    const select = document.getElementById('mult-select');
    if (!select) return;
    select.innerHTML = '';
    for (let i = 1; i <= 20; i++) {
        const opt = document.createElement('option');
        opt.value = i;
        opt.textContent = `${i}'ler Carpim Tablosu`;
        select.appendChild(opt);
    }
    renderAllMultTables();
}

const createMultCardHTML = (num) => {
    let rows = '';
    for (let j = 1; j <= 10; j++) rows += `<div>${num} x ${j} = <strong>${num * j}</strong></div>`;
    return `<div class="mult-card"><h4>${num}'ler</h4>${rows}</div>`;
};

function renderMultTable() {
    const num = parseInt(document.getElementById('mult-select').value);
    document.getElementById('mult-container').innerHTML = createMultCardHTML(num);
}

function renderAllMultTables() {
    let allHTML = '';
    for (let i = 1; i <= 20; i++) allHTML += createMultCardHTML(i);
    document.getElementById('mult-container').innerHTML = allHTML;
}

// USLU IFADELER TABLOSU
function initPowerTable() {
    const container = document.getElementById('power-container');
    if (!container) return;
    const bases = [
        { base: 2, maxPow: 10 }, { base: 3, maxPow: 6 }, { base: 4, maxPow: 5 },
        { base: 5, maxPow: 5 }, { base: 6, maxPow: 4 }, { base: 7, maxPow: 4 },
        { base: 8, maxPow: 4 }, { base: 9, maxPow: 4 }, { base: 10, maxPow: 6 }
    ];
    container.innerHTML = bases.map(item => {
        let rows = '';
        for (let p = 0; p <= item.maxPow; p++) {
            rows += `<div>${item.base}<sup>${p}</sup> = <strong>${Math.pow(item.base, p).toLocaleString('tr-TR')}</strong></div>`;
        }
        return `<div class="mult-card"><h4>${item.base}'nin Kuvvetleri</h4>${rows}</div>`;
    }).join('');
}

// HESAP MAKINESI + KALICI GECMIS (localStorage)
const display = document.getElementById('calc-display');
let calcHistory = JSON.parse(localStorage.getItem('mat_portal_calc_history')) || [];

const appendCalc = (val) => { if (display) display.value += val; };
const clearCalc = () => { if (display) display.value = ''; };
const deleteLast = () => { if (display) display.value = display.value.slice(0, -1); };
const setCalcValue = (val) => { if (display) display.value = val; };

function saveHistory() {
    localStorage.setItem('mat_portal_calc_history', JSON.stringify(calcHistory));
}

function addHistoryItem(expression, result) {
    calcHistory.unshift({ expression, result });
    if (calcHistory.length > 25) calcHistory.pop();
    saveHistory();
    renderCalcHistory();
}

function renderCalcHistory() {
    const listEl = document.getElementById('calc-history-list');
    if (!listEl) return;
    if (calcHistory.length === 0) {
        listEl.innerHTML = `<li class="empty-history">Henuz islem yapilmadi.</li>`;
        return;
    }
    listEl.innerHTML = calcHistory.map(item => `
        <li>
            <span class="hist-expr" title="Islemi ekrana geri yukle" onclick="setCalcValue('${item.expression}')">${item.expression}</span>
            <span class="hist-res" title="Sonucu isleme ekle" onclick="appendCalc('${item.result}')">= ${item.result}</span>
        </li>
    `).join('');
}

function askClearHistory() {
    if (calcHistory.length === 0) return;
    const confirmBox = document.getElementById('history-confirm');
    if (confirmBox) confirmBox.style.display = 'block';
}

function confirmClearHistory() {
    calcHistory = [];
    saveHistory();
    renderCalcHistory();
    cancelClearHistory();
}

function cancelClearHistory() {
    const confirmBox = document.getElementById('history-confirm');
    if (confirmBox) confirmBox.style.display = 'none';
}

function calcMath(type) {
    try {
        if (!display || !display.value) return;
        const raw = display.value;
        const val = eval(raw);
        if (type === 'sqrt') {
            if (val >= 0) {
                const res = Number(Math.sqrt(val).toFixed(6));
                display.value = res;
                addHistoryItem(`Kok(${raw})`, res);
            } else {
                display.value = 'Hata';
            }
        }
    } catch { display.value = 'Hata'; }
}

function calculateResult() {
    try {
        if (!display || !display.value) return;
        const expr = display.value;
        const res = Number(eval(expr).toFixed(6));
        display.value = res;
        addHistoryItem(expr, res);
    } catch { display.value = 'Hata'; }
}

// KLAVYE DESTEGI (ENTER = HESAPLA, ESC = TEMIZLE)
document.addEventListener('keydown', (e) => {
    const calcTab = document.getElementById('hesap');
    if (!calcTab || !calcTab.classList.contains('active')) return;
    if (e.key === 'Enter') {
        e.preventDefault();
        calculateResult();
    } else if (e.key === 'Escape') {
        clearCalc();
    } else if (document.activeElement !== display && /^[0-9+\-*/().]$/.test(e.key)) {
        display.focus();
    }
});

// BASLATICI
window.onload = () => {
    initTopics('donem1', 'selector-d1', 'content-d1');
    initTopics('donem2', 'selector-d2', 'content-d2');
    initMultTable();
    initPowerTable();
    renderCalcHistory();
};
