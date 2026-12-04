/* Arsip Soal & Pembahasan UAS MA1101 — bagian 1 (2013–2017) */
window.ARSIP = window.ARSIP || [];
(function (R) {
  const P = (n, q, d, t, j, a, x) => Object.assign({ n, q, d, t, j, a }, x || {});
  const raw = String.raw;

  R.push({
    id: "2013", title: "UAS 2013/2014 (UTS 2)", info: "Waktu 120 menit. Bagian A (7 soal), Bagian B (3 soal).",
    parts: [
      { name: "Bagian A", items: [
        P("A1", raw`Misalkan \(G(x)=\displaystyle\int_x^5 \sin(t^4)\,dt\). Tentukan \(G'(x)\).`,
          raw`\(G(x)=\int_x^5\sin(t^4)\,dt\), batas bawah berupa variabel \(x\).`, raw`\(G'(x)\).`,
          raw`Tukar batas agar variabel di batas atas: \(G(x)=-\int_5^x \sin(t^4)\,dt\). Menurut TDK I, \(\frac{d}{dx}\int_5^x f(t)\,dt=f(x)\), sehingga \[G'(x)=-\sin(x^4).\]`,
          raw`\(G'(x)=-\sin(x^4)\)`),
        P("A2", raw`Diketahui \(\displaystyle\int_{\pi/2}^{\pi}\sin^5x\,dx=\tfrac{8}{15}\). Tentukan \(\displaystyle\int_{-\pi}^{\pi/2}\sin^5x\,dx\).`,
          raw`\(\int_{\pi/2}^{\pi}\sin^5x\,dx=\frac{8}{15}\); \(\sin^5x\) fungsi ganjil.`, raw`\(\int_{-\pi}^{\pi/2}\sin^5x\,dx\).`,
          raw`Karena \(\sin(-x)^5=-\sin^5x\), fungsi ganjil sehingga \(\int_{-\pi}^{\pi}\sin^5x\,dx=0\). Dengan sifat penjumlahan selang: \[\int_{-\pi}^{\pi/2}\sin^5x\,dx=\int_{-\pi}^{\pi}\sin^5x\,dx-\int_{\pi/2}^{\pi}\sin^5x\,dx=0-\frac{8}{15}.\]`,
          raw`\(-\dfrac{8}{15}\)`),
        P("A3", raw`Tentukan \(b\) dan \(f(x)\) sehingga \(\displaystyle\lim_{n\to\infty}\sum_{i=1}^{n}\left(2+\frac{i}{n}\right)^2\frac1n=\int_1^b f(x)\,dx\).`,
          raw`Limit jumlah Riemann dengan batas bawah integral \(a=1\).`, raw`\(b\) dan \(f(x)\).`,
          raw`Bentuk umum: \(\int_a^b f(x)\,dx=\lim\sum f(x_i)\Delta x\) dengan \(\Delta x=\frac{b-a}{n}\), \(x_i=a+i\Delta x\).<ul><li>\(\Delta x=\frac1n=\frac{b-1}{n}\Rightarrow b=2\).</li><li>\(x_i=1+\frac in\Rightarrow\frac in=x_i-1\), sehingga \(\left(2+\frac in\right)^2=(2+x_i-1)^2=(1+x_i)^2\).</li></ul>`,
          raw`\(b=2\) dan \(f(x)=(1+x)^2\)`),
        P("A4", raw`Tentukan luas daerah yang dibatasi kurva \(y=\sqrt x\), \(y=-x\), dan garis \(y=1\).`,
          raw`\(y=\sqrt x\iff x=y^2\), \(y=-x\iff x=-y\), dan \(y=1\). Ketiganya bertemu di \((0,0)\); daerah berada pada \(0\le y\le1\).`, raw`Luas daerah \(L\).`,
          raw`Gunakan irisan horizontal (tebal \(\Delta y\)). Batas kanan \(x=y^2\), batas kiri \(x=-y\): \[\Delta L\approx\big(y^2-(-y)\big)\Delta y,\qquad L=\int_0^1(y^2+y)\,dy=\left[\tfrac{y^3}{3}+\tfrac{y^2}{2}\right]_0^1=\tfrac13+\tfrac12=\tfrac56.\]`,
          raw`Luasnya \(\tfrac56\) satuan luas`),
        P("A5", raw`Suatu pegas memiliki konstanta \(k=200\). Tentukan usaha untuk menarik pegas sehingga bertambah panjang 10 cm dari panjang aslinya.`,
          raw`\(k=200\) N/m, pertambahan panjang 0,1 m, Hukum Hooke \(F(x)=kx\).`, raw`Usaha \(W\).`,
          raw`\[W=\int_0^{0{,}1}200x\,dx=100x^2\Big|_0^{0{,}1}=100(0{,}01)=1.\]`,
          raw`Usaha yang diperlukan 1 Joule`),
        P("A6", raw`Tentukan \(\cos^{-1}\!\big(\cos(-\tfrac{8\pi}{7})\big)\).`,
          raw`Daerah hasil \(\cos^{-1}\) adalah \([0,\pi]\).`, raw`\(\cos^{-1}(\cos(-8\pi/7))\).`,
          raw`Cari sudut \(\theta\in[0,\pi]\) dengan \(\cos\theta=\cos(-8\pi/7)\). Karena cosinus genap dan periodik \(2\pi\): \[\cos\left(-\tfrac{8\pi}{7}\right)=\cos\left(\tfrac{8\pi}{7}\right)=\cos\left(2\pi-\tfrac{8\pi}{7}\right)=\cos\left(\tfrac{6\pi}{7}\right),\quad \tfrac{6\pi}{7}\in[0,\pi].\]`,
          raw`\(\cos^{-1}(\cos(-8\pi/7))=\dfrac{6\pi}{7}\)`,
          { k: raw`Solusi sumber menulis \(-\frac{8\pi}{7}+2\pi=\frac{4\pi}{7}\); yang benar \(-\frac{8\pi}{7}+2\pi=\frac{6\pi}{7}\).` }),
        P("A7", raw`Misalkan \(y=x^{\ln x}\). Tentukan \(y'(e)\).`,
          raw`\(y=x^{\ln x}\), \(x>0\).`, raw`\(y'(e)\).`,
          raw`Turunan logaritmik: \(\ln y=\ln x\cdot\ln x=(\ln x)^2\). Turunkan: \(\frac{y'}{y}=\frac{2\ln x}{x}\), maka \(y'=x^{\ln x}\cdot\frac{2\ln x}{x}\). Di \(x=e\): \(y(e)=e^1=e\), sehingga \(y'(e)=e\cdot\frac{2\cdot1}{e}=2\).`,
          raw`\(y'(e)=2\)`)
      ]},
      { name: "Bagian B", items: [
        P("B1", raw`Dua mobil (Anwar dan Budi) mula-mula berdampingan. Kecepatan (m/s) selama 5 detik pertama:
<table class="tbl"><tr><th>\(t\)</th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td></tr><tr><th>\(v_A\)</th><td>0</td><td>8</td><td>13</td><td>23</td><td>32</td><td>36</td></tr><tr><th>\(v_B\)</th><td>0</td><td>10</td><td>14</td><td>20</td><td>25</td><td>30</td></tr></table>Gunakan aturan trapesium untuk memperkirakan jarak kedua mobil setelah 5 detik.`,
          raw`Tabel kecepatan, \(\Delta t=1\), \(n=5\).`, raw`Jarak antar mobil \(S\) pada \(t=5\).`,
          raw`Kecepatan relatif \(v(t)=v_A-v_B\): \(0,-2,-1,3,7,6\). Jarak relatif \(S=\int_0^5 v(t)\,dt\). Aturan trapesium: \[S\approx\frac{\Delta t}{2}\big[v_0+2(v_1+v_2+v_3+v_4)+v_5\big]=\frac12\big[0+2(-2-1+3+7)+6\big]=\frac12(14+6)=10.\]`,
          raw`Jarak kedua mobil setelah 5 detik kira-kira 10 meter (Anwar di depan)`),
        P("B2", raw`\(D\) dibatasi \(y=\frac{1}{1+x^2}\), sumbu-\(x\) positif, sumbu-\(y\) positif, dan garis \(x=1\). Tentukan volume benda putar jika \(D\) diputar terhadap garis \(x=4\).`,
          raw`\(0\le x\le1\), \(0\le y\le\frac1{1+x^2}\); sumbu putar \(x=4\) (di kanan daerah).`, raw`Volume \(V\).`,
          raw`Irisan vertikal sejajar sumbu putar → metode kulit tabung. Jari-jari \(r=4-x\), tinggi \(h=\frac1{1+x^2}\): \[V=2\pi\int_0^1\frac{4-x}{1+x^2}\,dx=2\pi\left[4\tan^{-1}x-\tfrac12\ln(1+x^2)\right]_0^1=2\pi\left(4\cdot\tfrac\pi4-\tfrac12\ln2\right)=2\pi^2-\pi\ln2.\]`,
          raw`\(V=2\pi^2-\pi\ln2\) satuan volume`),
        P("B3", raw`Tangki berisi 120 liter larutan garam berkonsentrasi 1,5 g/L. Larutan 1 g/L masuk dengan laju 4 L/menit; larutan keluar 6 L/menit (teraduk sempurna). Tentukan banyak garam setelah \(t\) menit, \(0\le t\le60\).`,
          raw`\(V(0)=120\) L, \(y(0)=120\cdot1{,}5=180\) g; masuk 4 L/mnt @ 1 g/L; keluar 6 L/mnt.`, raw`\(y(t)\) = massa garam pada saat \(t\).`,
          raw`<ol><li>Volume: \(V(t)=120+(4-6)t=120-2t\).</li><li>Laju masuk: \(1\cdot4=4\) g/mnt. Laju keluar: \(\frac{y}{120-2t}\cdot6=\frac{3y}{60-t}\) g/mnt.</li><li>Model: \(\frac{dy}{dt}=4-\frac{3y}{60-t}\iff y'+\frac{3}{60-t}y=4\).</li><li>Faktor integrasi: \(e^{\int\frac{3}{60-t}dt}=e^{-3\ln(60-t)}=(60-t)^{-3}\).</li><li>\(\frac{d}{dt}\big[(60-t)^{-3}y\big]=4(60-t)^{-3}\Rightarrow(60-t)^{-3}y=2(60-t)^{-2}+C\Rightarrow y=2(60-t)+C(60-t)^3\).</li><li>\(y(0)=180\): \(120+C\cdot216000=180\Rightarrow C=\frac1{3600}\).</li></ol>`,
          raw`\(y(t)=2(60-t)+\dfrac{(60-t)^3}{3600}\) gram, \(0\le t\le60\)`)
      ]}
    ]
  });

  R.push({
    id: "2014", title: "UAS 2014/2015", info: "Senin, 8 Desember 2014, 100 menit. Bagian A (7 soal, maks 3), Bagian B (3 soal, maks 8).",
    parts: [
      { name: "Bagian A", items: [
        P("A1", raw`Hitunglah \(\displaystyle\int\frac{\sin x}{\sqrt{2+\cos x}}\,dx\).`,
          raw`Integran \(\frac{\sin x}{\sqrt{2+\cos x}}\).`, raw`Integral tak tentu.`,
          raw`Substitusi \(u=2+\cos x\), \(du=-\sin x\,dx\): \[\int\frac{\sin x}{\sqrt{2+\cos x}}dx=-\int u^{-1/2}du=-2u^{1/2}+C.\]`,
          raw`\(-2\sqrt{2+\cos x}+C\)`),
        P("A2", raw`Jika \(f(x)=x^5+x\), tentukan \((f^{-1})'(2)\).`,
          raw`\(f'(x)=5x^4+1>0\) (monoton naik, punya invers).`, raw`\((f^{-1})'(2)\).`,
          raw`\(f(x)=2\iff x^5+x=2\iff x=1\). Rumus turunan invers \((f^{-1})'(y)=\frac1{f'(x)}\) dengan \(y=f(x)\), sehingga \((f^{-1})'(2)=\frac1{f'(1)}=\frac16\).`,
          raw`\((f^{-1})'(2)=\dfrac16\)`),
        P("A3", raw`\(f\) fungsi ganjil dengan \(\int_0^1 f(x)\sin x\,dx=4\) dan \(\int_0^1f(x)\cos x\,dx=6\). Hitung \(\displaystyle\int_{-1}^1\big(f(x)\sin x+f(x)\cos x+f(x)\sin^2x\big)dx\).`,
          raw`\(f\) ganjil; dua nilai integral di atas.`, raw`Nilai integral pada \([-1,1]\).`,
          raw`Periksa paritas tiap suku (ganjil×ganjil = genap, ganjil×genap = ganjil):<ul><li>\(f(x)\sin x\): genap \(\Rightarrow\int_{-1}^1=2\int_0^1 f\sin x\,dx=8\).</li><li>\(f(x)\cos x\): ganjil \(\Rightarrow\int_{-1}^1=0\).</li><li>\(f(x)\sin^2x\): ganjil (karena \(\sin^2x\) genap) \(\Rightarrow\int_{-1}^1=0\).</li></ul>`,
          raw`Nilainya \(8+0+0=8\)`),
        P("A4", raw`Alas benda padat \(B\) adalah daerah \(D\) yang dibatasi \(y=\sqrt x\), garis \(x=4\), dan sumbu-\(x\). Irisan yang tegak lurus sumbu-\(x\) selalu berbentuk persegi. Hitung volume \(B\).`,
          raw`\(D: 0\le x\le4,\ 0\le y\le\sqrt x\); penampang persegi dengan sisi \(s=\sqrt x\).`, raw`Volume \(B\).`,
          raw`\[\Delta V\approx s^2\Delta x=(\sqrt x)^2\Delta x=x\,\Delta x,\qquad V=\int_0^4x\,dx=\frac{x^2}{2}\Big|_0^4=8.\]`,
          raw`Volume \(B\) adalah 8 satuan volume`),
        P("A5", raw`Jika \(y\) fungsi dari \(x\) yang termuat dalam \(xe^y+x^2y=1\), tentukan \(\frac{dy}{dx}\) di titik \((1,0)\).`,
          raw`Persamaan implisit \(xe^y+x^2y=1\), titik \((1,0)\).`, raw`\(\frac{dy}{dx}\) di \((1,0)\).`,
          raw`Turunkan implisit terhadap \(x\): \[e^y+xe^yy'+2xy+x^2y'=0.\] Substitusi \(x=1,y=0\): \(1+y'+0+y'=0\Rightarrow y'=-\frac12\).`,
          raw`\(\left.\dfrac{dy}{dx}\right|_{(1,0)}=-\dfrac12\)`),
        P("A6", raw`Jika \(f(x)=x\displaystyle\int_0^{2x}\cos(t^2)\,dt\), hitunglah \(f'(x)\).`,
          raw`\(f\) berbentuk hasil kali \(x\cdot G(x)\) dengan \(G(x)=\int_0^{2x}\cos(t^2)dt\).`, raw`\(f'(x)\).`,
          raw`TDK I + aturan rantai: \(G'(x)=\cos\big((2x)^2\big)\cdot2=2\cos(4x^2)\). Aturan perkalian: \[f'(x)=G(x)+xG'(x)=\int_0^{2x}\cos(t^2)\,dt+2x\cos(4x^2).\]`,
          raw`\(f'(x)=\displaystyle\int_0^{2x}\cos(t^2)\,dt+2x\cos(4x^2)\)`),
        P("A7", raw`Hitunglah \(\displaystyle\int_0^1\frac{1}{\cosh x+\sinh x}\,dx\).`,
          raw`\(\cosh x=\frac{e^x+e^{-x}}2\), \(\sinh x=\frac{e^x-e^{-x}}2\).`, raw`Nilai integral.`,
          raw`\(\cosh x+\sinh x=e^x\), sehingga \[\int_0^1e^{-x}dx=-e^{-x}\Big|_0^1=1-e^{-1}.\]`,
          raw`\(1-\dfrac1e\)`)
      ]},
      { name: "Bagian B", items: [
        P("B1", raw`Keping homogen \(D\) (rapat massa \(\delta\)) dibatasi \(y=f(x)=x-x^2\) dan sumbu-\(x\). (a) Hitung luas \(D\). (b) Jika pusat massa \(D\) adalah \((a,b)\), tentukan \(a\). (c) Jika \(D\) diputar terhadap garis \(x=2\), tentukan volumenya.`,
          raw`\(x-x^2=0\iff x=0,1\); daerah \(0\le x\le1,\ 0\le y\le x-x^2\).`, raw`Luas \(A\), absis pusat massa \(a\), volume \(V\) terhadap \(x=2\).`,
          raw`(a) \(A=\int_0^1(x-x^2)dx=\frac12-\frac13=\frac16\).<br>(b) Momen terhadap sumbu-\(y\): \(M_y=\delta\int_0^1x(x-x^2)dx=\delta\left(\frac13-\frac14\right)=\frac{\delta}{12}\); massa \(m=\delta A=\frac\delta6\). \[a=\frac{M_y}{m}=\frac{1/12}{1/6}=\frac12\quad(\text{sesuai simetri parabola terhadap }x=\tfrac12).\](c) Kulit tabung, jari-jari \(2-x\), tinggi \(x-x^2\): \[V=2\pi\int_0^1(2-x)(x-x^2)dx=2\pi\int_0^1(2x-3x^2+x^3)dx=2\pi\left(1-1+\tfrac14\right)=\frac\pi2.\]`,
          raw`(a) \(A=\frac16\); (b) \(a=\frac12\); (c) \(V=\frac\pi2\)`),
        P("B2", raw`Tentukan solusi khusus PD \(y'+\dfrac{x+1}{x}y=e^{-x}\), \(x>0\), dan \(y(1)=0\).`,
          raw`PD linear orde satu, \(P(x)=1+\frac1x\), \(Q(x)=e^{-x}\), \(y(1)=0\).`, raw`Solusi khusus \(y(x)\).`,
          raw`Faktor integrasi: \(e^{\int(1+\frac1x)dx}=e^{x+\ln x}=xe^x\). Kalikan: \[\frac{d}{dx}(xe^xy)=xe^x\cdot e^{-x}=x\Rightarrow xe^xy=\frac{x^2}{2}+C.\] \(y(1)=0\): \(0=\frac12+C\Rightarrow C=-\frac12\).`,
          raw`\(y=\dfrac{x^2-1}{2x\,e^x}=\dfrac{(x^2-1)e^{-x}}{2x}\)`),
        P("B3", raw`Siput bergerak sepanjang sumbu-\(x\) dengan laju \(v(t)=e^{t^2}\) cm/menit. (a) Gunakan aturan trapesium \(n=4\) untuk menaksir jarak tempuh selama 1 menit pertama. (b) Tentukan \(n\) agar galat trapesium tidak melebihi \(\frac{e}{32}\), dengan \(E_n=-\frac{(b-a)^3}{12n^2}f''(c)\).`,
          raw`\(s=\int_0^1e^{t^2}dt\), \(a=0,b=1\).`, raw`Taksiran \(T_4\) dan \(n\) minimum.`,
          raw`(a) \(h=\frac14\), titik \(0,\frac14,\frac12,\frac34,1\): \[T_4=\frac h2\left[f(0)+2f(\tfrac14)+2f(\tfrac12)+2f(\tfrac34)+f(1)\right]=\frac18\left[1+2e^{1/16}+2e^{1/4}+2e^{9/16}+e\right]\ (\approx1{,}49\text{ cm}).\](b) \(f'(t)=2te^{t^2}\), \(f''(t)=(2+4t^2)e^{t^2}\), naik pada \([0,1]\), maka \(|f''(c)|\le f''(1)=6e\). \[|E_n|\le\frac{1^3}{12n^2}\cdot6e=\frac{e}{2n^2}\le\frac e{32}\iff n^2\ge16\iff n\ge4.\]`,
          raw`(a) jarak \(\approx\frac18[1+2e^{1/16}+2e^{1/4}+2e^{9/16}+e]\) cm; (b) cukup \(n=4\) (atau \(n\ge4\))`)
      ]}
    ]
  });

  R.push({
    id: "2016", title: "UAS 2016/2017", info: "Selasa, 6 Desember 2016, 100 menit. Bagian A (7 soal, maks 3), Bagian B (3 soal, maks 8).",
    parts: [
      { name: "Bagian A", items: [
        P("A1", raw`Hitunglah \(\displaystyle\int xe^{x^2+2}\,dx\).`,
          raw`Integran \(xe^{x^2+2}\).`, raw`Antiturunan.`,
          raw`\(u=x^2+2\), \(du=2x\,dx\): \(\int xe^{x^2+2}dx=\frac12\int e^u\,du=\frac12e^u+C\).`,
          raw`\(\displaystyle\int xe^{x^2+2}dx=\tfrac12e^{x^2+2}+C\)`),
        P("A2", raw`Jika \(\int_0^1f=1\), \(\int_1^2f=2\), \(\int_{-2}^0g=3\) dan \(g\) genap, hitunglah \(\int_0^2\big(f(x)+g(x)\big)dx\).`,
          raw`Nilai-nilai integral di atas; \(g\) genap.`, raw`\(\int_0^2(f+g)\,dx\).`,
          raw`\(\int_0^2f=\int_0^1f+\int_1^2f=3\). Karena \(g\) genap, \(\int_0^2g=\int_{-2}^0g=3\). Linearitas: \(\int_0^2(f+g)=3+3\).`,
          raw`Nilainya 6`),
        P("A3", raw`\(F(x)=\int_0^xf(s)\,ds\), \(0\le x\le2\), dengan grafik \(f\): garis dari \((0,0)\) turun ke titik minimum di \(x=\frac34\), naik ke \((1,0)\), naik lagi ke titik maksimum di \(x=\frac32\), lalu turun ke \((2,0)\). Tentukan selang kemonotonan \(F\).`,
          raw`\(f<0\) pada \((0,1)\) dan \(f>0\) pada \((1,2)\) (dari grafik).`, raw`Selang \(F\) naik/turun.`,
          raw`Menurut TDK I, \(F'(x)=f(x)\). Maka \(F'<0\) pada \((0,1)\) dan \(F'>0\) pada \((1,2)\).`,
          raw`\(F\) turun pada \([0,1]\) dan naik pada \([1,2]\) (minimum di \(x=1\))`),
        P("A4", raw`Kolam renang lebar 6 m. Kedalaman diukur tiap 2 m sepanjang kolam: 0,7; 1,5; 2,0; 2,4; 2,8; 3,1; 3,4; 3,6; 3,9 (m). Taksir volume kolam dengan Aturan Trapesium.`,
          raw`9 data kedalaman, \(h=2\) m, \(n=8\) subselang (panjang kolam 16 m), lebar 6 m.`, raw`Hampiran volume.`,
          raw`Luas penampang samping \(A=\int_0^{16}d(x)\,dx\): \[A\approx\frac22\big[0{,}7+2(1{,}5+2{,}0+2{,}4+2{,}8+3{,}1+3{,}4+3{,}6)+3{,}9\big]=0{,}7+37{,}6+3{,}9=42{,}2\text{ m}^2.\] Volume \(=6\times A\approx6\times42{,}2=253{,}2\) m³.`,
          raw`Volume kolam \(\approx253{,}2\) m³`,
          { k: raw`Angka kedalaman pertama pada scan tidak terlalu jelas (terbaca 0,7 atau 0,77). Jika 0,77, maka \(A\approx42{,}27\) dan \(V\approx253{,}6\) m³.` }),
        P("A5", raw`Hitung luas daerah yang dibatasi \(y=\tan x\), \(-\frac\pi4\le x\le\frac\pi4\), dan sumbu-\(x\).`,
          raw`\(\tan x\) fungsi ganjil; negatif pada \([-\frac\pi4,0)\), positif pada \((0,\frac\pi4]\).`, raw`Luas.`,
          raw`Karena simetri, \[L=2\int_0^{\pi/4}\tan x\,dx=2\big[-\ln|\cos x|\big]_0^{\pi/4}=2\left(-\ln\tfrac{\sqrt2}{2}\right)=2\cdot\tfrac12\ln2=\ln2.\]`,
          raw`Luasnya \(\ln2\)`),
        P("A6", raw`Hitunglah \(\tan\!\left(\sin^{-1}\frac13\right)\).`,
          raw`\(\theta=\sin^{-1}\frac13\in(0,\frac\pi2)\), \(\sin\theta=\frac13\).`, raw`\(\tan\theta\).`,
          raw`Segitiga siku-siku: depan 1, miring 3, samping \(\sqrt{9-1}=2\sqrt2\). \(\tan\theta=\frac1{2\sqrt2}=\frac{\sqrt2}4\).`,
          raw`\(\tan(\sin^{-1}\frac13)=\dfrac{\sqrt2}{4}\)`),
        P("A7", raw`Tentukan \(k\) sehingga \(y=\sinh2x\) memenuhi \(y''+ky=0\).`,
          raw`\(y=\sinh2x\).`, raw`\(k\).`,
          raw`\(y'=2\cosh2x\), \(y''=4\sinh2x=4y\). Maka \(4y+ky=0\) untuk semua \(x\Rightarrow k=-4\).`,
          raw`\(k=-4\)`)
      ]},
      { name: "Bagian B", items: [
        P("B1", raw`\(f\) kontinu pada \([a,b]\). (a) Gunakan substitusi \(u=b-x\) untuk menunjukkan \(\int_a^bf(u)\,du=\int_0^{b-a}f(b-x)\,dx\). (b) Hitung \(\displaystyle\int_0^{2\pi}\frac{\sin(\pi-x)}{2+\cos(\pi-x)}dx\).`,
          raw`\(f\) kontinu; substitusi \(u=b-x\).`, raw`Bukti (a) dan nilai integral (b).`,
          raw`(a) Pada \(\int_0^{b-a}f(b-x)dx\), misalkan \(u=b-x\), \(du=-dx\); \(x=0\to u=b\), \(x=b-a\to u=a\): \[\int_0^{b-a}f(b-x)\,dx=\int_b^af(u)(-du)=\int_a^bf(u)\,du.\ \blacksquare\](b) Ambil \(f(u)=\frac{\sin u}{2+\cos u}\) dan \(b=\pi\), \(b-a=2\pi\Rightarrow a=-\pi\). Dari (a): \[\int_0^{2\pi}\frac{\sin(\pi-x)}{2+\cos(\pi-x)}dx=\int_{-\pi}^{\pi}\frac{\sin u}{2+\cos u}du=0,\] karena integran ganjil (pembilang ganjil, penyebut genap) pada selang simetris. (Cek langsung: integran \(=\frac{\sin x}{2-\cos x}\) dengan antiturunan \(\ln(2-\cos x)\), dan \(\ln(2-\cos2\pi)-\ln(2-\cos0)=0\).)`,
          raw`(a) terbukti; (b) nilainya 0`),
        P("B2", raw`Diketahui PD \((x+2)y'-2(x^2+2x)y=\dfrac{e^{x^2}}{x+2}\). (a) Tentukan faktor integrasinya. (b) Jika \(y=0\) saat \(x=0\), tentukan solusinya.`,
          raw`PD linear; \(y(0)=0\).`, raw`Faktor integrasi dan solusi khusus.`,
          raw`Bagi dengan \((x+2)\) dan gunakan \(x^2+2x=x(x+2)\): \[y'-2x\,y=\frac{e^{x^2}}{(x+2)^2}.\](a) \(P(x)=-2x\), faktor integrasi \(e^{\int-2x\,dx}=e^{-x^2}\).<br>(b) \(\frac{d}{dx}\big(e^{-x^2}y\big)=\frac1{(x+2)^2}\Rightarrow e^{-x^2}y=-\frac1{x+2}+C\). Dari \(y(0)=0\): \(0=-\frac12+C\Rightarrow C=\frac12\). \[y=e^{x^2}\left(\frac12-\frac1{x+2}\right)=\frac{x\,e^{x^2}}{2(x+2)}.\]`,
          raw`(a) faktor integrasi \(e^{-x^2}\); (b) \(y=\dfrac{x\,e^{x^2}}{2(x+2)}\)`),
        P("B3", raw`Tangki berbentuk piramida terpancung (alas persegi sisi 6 m di bawah, permukaan atas persegi sisi 4 m, tinggi 3 m) penuh air dengan berat jenis \(w\) N/m³. Air dipompa tepat ke pinggir atas tangki. Hitung kerja untuk mengosongkan tangki.`,
          raw`Sisi pada ketinggian \(y\) (dari dasar): linear dari 6 (\(y=0\)) ke 4 (\(y=3\)), yaitu \(s(y)=6-\frac23y\). Jarak angkat \(3-y\).`, raw`Kerja \(W\).`,
          raw`Irisan horizontal tebal \(\Delta y\): \(\Delta V\approx s(y)^2\Delta y\), berat \(\Delta F\approx w\,s^2\Delta y\), kerja \(\Delta W\approx w\,s^2(3-y)\Delta y\). \[W=w\int_0^3\left(6-\tfrac23y\right)^2(3-y)\,dy.\] Substitusi \(u=3-y\) (\(s=4+\frac23u\)): \[W=w\int_0^3\left(4+\tfrac23u\right)^2u\,du=w\int_0^3\left(16u+\tfrac{16}3u^2+\tfrac49u^3\right)du=w\left[8u^2+\tfrac{16}9u^3+\tfrac19u^4\right]_0^3=w(72+48+9).\]`,
          raw`Kerja yang diperlukan \(W=129w\) Joule`)
      ]}
    ]
  });
  R.push({
    id: "2017", title: "UAS 2017/2018", info: "Selasa, 5 Desember 2017, 110 menit. Bagian A (7 soal, maks 3), Bagian B (3 soal, maks 8).",
    parts: [
      { name: "Bagian A", items: [
        P("A1", raw`Tentukan \(f\) yang grafiknya melalui \((9,4)\) dan gradien garis singgungnya di setiap titik \((x,f(x))\) adalah \(3\sqrt x\).`,
          raw`\(f'(x)=3\sqrt x\), \(f(9)=4\).`, raw`\(f(x)\).`,
          raw`\(f(x)=\int3x^{1/2}dx=2x^{3/2}+C\). \(f(9)=2\cdot27+C=4\Rightarrow C=-50\).`,
          raw`\(f(x)=2x^{3/2}-50\)`),
        P("A2", raw`Tentukan hampiran \(\displaystyle\int_0^3\frac{2}{2+t^2}dt\) dengan metode trapesium \(n=3\).`,
          raw`\(f(t)=\frac2{2+t^2}\), \(h=1\): \(f(0)=1,\ f(1)=\frac23,\ f(2)=\frac13,\ f(3)=\frac2{11}\).`, raw`\(T_3\).`,
          raw`\[T_3=\frac12\left[1+2\cdot\tfrac23+2\cdot\tfrac13+\tfrac2{11}\right]=\frac12\left[3+\tfrac2{11}\right]=\frac12\cdot\frac{35}{11}=\frac{35}{22}.\]`,
          raw`Hampirannya \(\dfrac{35}{22}\approx1{,}59\)`),
        P("A3", raw`\(g\) kontinu, genap, dan periodik dengan periode \(p\). Jika \(\int_{-p}^pg(x)dx=10\), tentukan \(\int_0^{3p}g(x)dx\).`,
          raw`\(g\) genap, periode \(p\), \(\int_{-p}^pg=10\).`, raw`\(\int_0^{3p}g\).`,
          raw`Genap: \(\int_{-p}^pg=2\int_0^pg=10\Rightarrow\int_0^pg=5\). Periodik: integral pada setiap selang sepanjang \(p\) sama, sehingga \(\int_0^{3p}g=3\int_0^pg=15\).`,
          raw`\(\int_0^{3p}g(x)dx=15\)`),
        P("A4", raw`Pasangkan integral berikut dengan daerah \(D_1,\dots,D_6\) pada gambar: (1) \(\int_0^3(3x-x^2)dx\); (2) \(\int_0^3(3+2x-x^2)dx\); (3) \(\int_0^3(12-x-x^2)dx\).<br>Daerah: \(D_1\): di bawah \(y=x+2\) (contoh); \(D_2\): antara \(y=12-x^2\) dan \(y=x\); \(D_3\): antara \(y=x+2\) dan \(y=x^2-3x+2\); \(D_4\): antara \(y=2x+3\) dan \(y=x^2\); \(D_5\): antara \(y=-x^2+2x+3\) dan \(y=3-x\); \(D_6\): antara \(y=2x+3\) dan \(y=x^2-2x+3\) (semua pada \(0\le x\le3\)).`,
          raw`Luas antara dua kurva \(=\int(\text{atas}-\text{bawah})dx\).`, raw`Pasangan integral–daerah.`,
          raw`Hitung selisih atas−bawah tiap daerah:<ul><li>\(D_2\): \((12-x^2)-x=12-x-x^2\to\) integral (3).</li><li>\(D_3\): \((x+2)-(x^2-3x+2)=4x-x^2\) (tidak ada di tabel).</li><li>\(D_4\): \((2x+3)-x^2=3+2x-x^2\to\) integral (2).</li><li>\(D_5\): \((-x^2+2x+3)-(3-x)=3x-x^2\to\) integral (1).</li><li>\(D_6\): \((2x+3)-(x^2-2x+3)=4x-x^2\) (tidak ada di tabel).</li></ul>`,
          raw`(1)\(\leftrightarrow D_5\), (2)\(\leftrightarrow D_4\), (3)\(\leftrightarrow D_2\)`),
        P("A5", raw`Hitunglah \(\sin\!\left(\cos^{-1}\frac13\right)\).`,
          raw`\(\theta=\cos^{-1}\frac13\in[0,\pi]\), sehingga \(\sin\theta\ge0\).`, raw`\(\sin\theta\).`,
          raw`\(\sin\theta=\sqrt{1-\cos^2\theta}=\sqrt{1-\frac19}=\frac{2\sqrt2}3\).`,
          raw`Nilainya \(\dfrac{2\sqrt2}{3}\)`),
        P("A6", raw`Tentukan \(\displaystyle\int\frac{e^{x+1}}{1+e^x}dx\).`,
          raw`\(e^{x+1}=e\cdot e^x\).`, raw`Antiturunan.`,
          raw`\(u=1+e^x\), \(du=e^xdx\): \(\int\frac{e\cdot e^x}{1+e^x}dx=e\int\frac{du}{u}=e\ln|u|+C\).`,
          raw`\(\displaystyle\int\frac{e^{x+1}}{1+e^x}dx=e\ln(1+e^x)+C\)`),
        P("A7", raw`Jika \(y(x)=\ln(\cosh x)\), hitunglah \(y'(0)\).`,
          raw`\(y=\ln(\cosh x)\).`, raw`\(y'(0)\).`,
          raw`\(y'=\frac{\sinh x}{\cosh x}=\tanh x\), maka \(y'(0)=\tanh0=0\).`,
          raw`\(y'(0)=0\)`)
      ]},
      { name: "Bagian B", items: [
        P("B1", raw`Daerah \(R\) dibatasi \(y=\sqrt{x+2}\), \(y=x\), dan sumbu-\(x\). (a) Sketsalah \(R\). (b) Tentukan volume benda putar jika \(R\) diputar terhadap garis \(y=-1\).`,
          raw`\(\sqrt{x+2}=x\Rightarrow x^2-x-2=0\Rightarrow x=2\) (titik \((2,2)\)); \(y=\sqrt{x+2}\) memotong sumbu-\(x\) di \((-2,0)\).`, raw`Sketsa dan volume \(V\).`,
          raw`(a) \(R\) adalah daerah bertitik sudut \((-2,0),(0,0),(2,2)\): dibatasi di kiri-atas oleh kurva akar dari \((-2,0)\) ke \((2,2)\), di bawah oleh sumbu-\(x\) dari \(-2\) ke 0, dan di kanan oleh garis \(y=x\) dari \((0,0)\) ke \((2,2)\). Dalam \(y\): \(0\le y\le2,\ y^2-2\le x\le y\).<br>(b) Kulit tabung (irisan horizontal), jari-jari \(y-(-1)=y+1\), panjang \(y-(y^2-2)=2+y-y^2\): \[V=2\pi\int_0^2(y+1)(2+y-y^2)dy=2\pi\int_0^2(-y^3+3y+2)dy=2\pi\left[-\tfrac{y^4}4+\tfrac{3y^2}2+2y\right]_0^2=2\pi(-4+6+4)=12\pi.\] (Cek dengan cincin: \(\pi\int_{-2}^2[(\sqrt{x+2}+1)^2-1]dx-\pi\int_0^2[(x+1)^2-1]dx=\pi(\frac{56}3-\frac{20}3)=12\pi\).)`,
          raw`Volume benda putar \(12\pi\) satuan volume`),
        P("B2", raw`\(F(x)=\int_1^{3x}g(t)\,dt\) dengan \(g\) kontinu pada \((0,\infty)\). (a) Tentukan \(F'(1)\) jika \(g(1)=1\) dan \(g(3)=2\). (b) Hitung \(F(e^2)-F(1)\) jika \(g(t)=\frac1t\).`,
          raw`\(F(x)=\int_1^{3x}g(t)dt\).`, raw`\(F'(1)\); \(F(e^2)-F(1)\).`,
          raw`(a) TDK I + aturan rantai: \(F'(x)=3g(3x)\), maka \(F'(1)=3g(3)=6\).<br>(b) \(F(x)=\int_1^{3x}\frac{dt}t=\ln(3x)\). \(F(e^2)-F(1)=\ln(3e^2)-\ln3=2\).`,
          raw`(a) \(F'(1)=6\); (b) \(F(e^2)-F(1)=2\)`),
        P("B3", raw`Tangki berisi 1000 L minuman dengan kadar gula 4 g/L. Ditambahkan gula 600 g/jam, diaduk merata; tangki bocor sehingga minuman keluar 1 L/jam (penambahan gula tidak menambah volume). (a) Tulis PD untuk \(y(t)\) (gram gula). (b) Berapa lama agar kadar gula 6 g/L? (\(\ln1000\approx6{,}9\), \(e^{4138/600}\approx989\).)`,
          raw`\(y(0)=4000\) g; \(V(t)=1000-t\) L; masuk 600 g/jam; keluar \(1\cdot\frac{y}{1000-t}\) g/jam.`, raw`PD dan waktu \(t\) saat kadar \(=6\) g/L.`,
          raw`(a) \[\frac{dy}{dt}=600-\frac{y}{1000-t},\qquad y(0)=4000.\](b) Bentuk linear \(y'+\frac1{1000-t}y=600\). Faktor integrasi \(e^{\int\frac{dt}{1000-t}}=e^{-\ln(1000-t)}=\frac1{1000-t}\): \[\frac{d}{dt}\left(\frac{y}{1000-t}\right)=\frac{600}{1000-t}\Rightarrow\frac{y}{1000-t}=-600\ln(1000-t)+C.\] Perhatikan \(\frac{y}{1000-t}\) adalah kadar gula \(c(t)\). \(c(0)=4\Rightarrow C=4+600\ln1000\), sehingga \[c(t)=4+600\ln\frac{1000}{1000-t}.\] Kadar 6: \(600\ln\frac{1000}{1000-t}=2\Rightarrow1000-t=1000e^{-1/300}\Rightarrow t=1000\left(1-e^{-1/300}\right)\approx3{,}33\) jam.`,
          raw`(a) \(y'=600-\frac{y}{1000-t}\), \(y(0)=4000\); (b) \(t=1000(1-e^{-1/300})\) jam (\(\approx11\) jam menurut pendekatan di soal; \(\approx3{,}33\) jam secara eksak)`,
          { k: raw`Dengan pembulatan yang diberikan soal (\(\ln1000\approx6{,}9\)): \(C\approx4144\), \(\ln(1000-t)=\frac{4138}{600}\), \(1000-t\approx989\), sehingga \(t\approx11\) jam — ini jawaban yang dimaksud penyusun soal. Selisihnya berasal dari pembulatan \(\ln1000\) (nilai eksak 6,9078); nilai eksaknya \(\approx3{,}33\) jam.` })
      ]}
    ]
  });
  R.push({
    id: "2018", title: "UAS 2018/2019", info: "Sabtu, 1 Desember 2018, 100 menit. Bagian A (7 soal, maks 3), Bagian B (3 soal, maks 8).",
    parts: [
      { name: "Bagian A", items: [
        P("A1", raw`Tentukan semua antiturunan dari \(f(x)=1+\sin(2x)\).`,
          raw`\(f(x)=1+\sin2x\).`, raw`\(\int f(x)\,dx\).`,
          raw`\(\int(1+\sin2x)\,dx=x-\frac12\cos2x+C\).`,
          raw`Antiturunannya \(x-\frac12\cos(2x)+C\)`),
        P("A2", raw`Tentukan luas daerah yang diarsir: antara garis \(y=x-1\) (atas) dan parabola \(y=(x-1)^2\) (bawah), dari \(A(1,0)\) ke \(B(2,1)\).`,
          raw`Kedua kurva berpotongan di \(x=1\) dan \(x=2\); pada \([1,2]\), \(x-1\ge(x-1)^2\).`, raw`Luas \(A\).`,
          raw`Irisan vertikal: \[A=\int_1^2\big[(x-1)-(x-1)^2\big]dx\overset{u=x-1}{=}\int_0^1(u-u^2)\,du=\tfrac12-\tfrac13=\tfrac16.\]`,
          raw`Luasnya \(\dfrac16\)`),
        P("A3", raw`Tentukan \(\cos\!\left[\tan^{-1}\!\left(\frac14\right)\right]\).`,
          raw`\(\theta=\tan^{-1}\frac14\in(0,\frac\pi2)\).`, raw`\(\cos\theta\).`,
          raw`Segitiga: depan 1, samping 4, miring \(\sqrt{17}\). Maka \(\cos\theta=\frac4{\sqrt{17}}\) (positif karena \(\theta\) di kuadran I).`,
          raw`Nilainya \(\dfrac4{\sqrt{17}}=\dfrac{4\sqrt{17}}{17}\)`),
        P("A4", raw`Periksa apakah \(y=(x+2)e^x\) solusi PD \(\frac{dy}{dx}-y=e^x\).`,
          raw`\(y=(x+2)e^x\).`, raw`Apakah memenuhi PD?`,
          raw`\(y'=e^x+(x+2)e^x\). Maka \(y'-y=e^x+(x+2)e^x-(x+2)e^x=e^x\ \checkmark\).`,
          raw`Ya, \(y=(x+2)e^x\) merupakan solusi PD tersebut`),
        P("A5", raw`\(F(x)=\int_1^{2x}\cos(t^2)\,dt\). Tentukan \(F'\!\left(\frac{\sqrt\pi}2\right)\).`,
          raw`Batas atas \(2x\).`, raw`\(F'(\sqrt\pi/2)\).`,
          raw`\(F'(x)=\cos\big((2x)^2\big)\cdot2=2\cos(4x^2)\). Di \(x=\frac{\sqrt\pi}2\): \(4x^2=\pi\), \(F'=2\cos\pi=-2\).`,
          raw`\(F'\!\left(\frac{\sqrt\pi}2\right)=-2\)`),
        P("A6", raw`\(f\) genap dan terintegralkan pada \(\mathbb R\). Jika \(\int_{-1}^4f=10\) dan \(\int_1^4f=6\), tentukan \(\int_0^1f\).`,
          raw`\(f\) genap; dua nilai integral.`, raw`\(\int_0^1f\).`,
          raw`\(\int_{-1}^1f=\int_{-1}^4f-\int_1^4f=4\). Genap: \(\int_{-1}^1f=2\int_0^1f\Rightarrow\int_0^1f=2\).`,
          raw`\(\int_0^1f(x)dx=2\)`),
        P("A7", raw`Tentukan \(dy/dx\) jika \(y=x^{x+1}\).`,
          raw`\(y=x^{x+1}\), \(x>0\).`, raw`\(y'\).`,
          raw`\(\ln y=(x+1)\ln x\Rightarrow\frac{y'}y=\ln x+\frac{x+1}x\).`,
          raw`\(\dfrac{dy}{dx}=x^{x+1}\left(\ln x+\dfrac{x+1}{x}\right)\)`)
      ]},
      { name: "Bagian B", items: [
        P("B1", raw`Dinding tangki (tinggi 2, alas tertutup) diperoleh dengan memutar kurva \(y=x^2-1\), \(0\le y\le2\), terhadap sumbu-\(y\). (a) Tentukan volume tangki. (b) Jika tangki penuh air dengan berat jenis \(\delta\), hitung kerja memompa seluruh air sampai ketinggian 6 satuan dari alas tangki.`,
          raw`\(x=\sqrt{y+1}\) untuk \(0\le y\le2\); alas di \(y=0\).`, raw`Volume \(V\) dan kerja \(W\).`,
          raw`(a) Cakram horizontal: \(\Delta V\approx\pi(\sqrt{y+1})^2\Delta y=\pi(y+1)\Delta y\). \[V=\pi\int_0^2(y+1)\,dy=\pi\left[\tfrac{y^2}2+y\right]_0^2=4\pi.\](b) Berat irisan \(\Delta F\approx\delta\pi(y+1)\Delta y\), dipindahkan sejauh \(6-y\): \[W=\pi\delta\int_0^2(y+1)(6-y)\,dy=\pi\delta\int_0^2(-y^2+5y+6)\,dy=\pi\delta\left(-\tfrac83+10+12\right)=\frac{58\pi\delta}{3}.\]`,
          raw`(a) \(V=4\pi\); (b) \(W=\dfrac{58\pi\delta}{3}\)`),
        P("B2", raw`Ruangan bersuhu konstan 20°C; kopi awalnya 96°C. Laju pendinginan sebanding dengan selisih suhu kopi dan ruangan. (a) Tentukan PD-nya. (b) Selesaikan PD. (c) Jika setelah 10 menit suhu 58°C, berapa lama hingga 39°C?`,
          raw`\(T(0)=96\), \(T(10)=58\), suhu ruang 20.`, raw`PD, solusi, dan \(t\) saat \(T=39\).`,
          raw`(a) \(\dfrac{dT}{dt}=k(T-20)\), \(k\) konstanta (negatif).<br>(b) Pisahkan peubah: \(\int\frac{dT}{T-20}=\int k\,dt\Rightarrow\ln(T-20)=kt+C_1\Rightarrow T=20+Ce^{kt}\). \(T(0)=96\Rightarrow C=76\): \(T=20+76e^{kt}\).<br>(c) \(58=20+76e^{10k}\Rightarrow e^{10k}=\frac12\), jadi \(T=20+76\cdot2^{-t/10}\). Untuk \(T=39\): \(76\cdot2^{-t/10}=19\Rightarrow2^{-t/10}=\frac14\Rightarrow t=20\).`,
          raw`(a) \(T'=k(T-20)\); (b) \(T=20+76e^{kt}\); (c) \(t=20\) menit`),
        P("B3", raw`\(f(x)=\frac1{2x+1}\). \(L_n\) = hampiran \(\int_1^5f(x)dx\) dengan jumlah Riemann kiri \(n\) partisi seragam. (a) Tentukan \(L_4\). (b) Tentukan \(n\) cukup kecil agar galat mutlak \(<0{,}001\), dengan \(E_n=\frac{(b-a)^2}{2n}f'(c)\), \(c\in[a,b]\). (c) Untuk \(n=2018\), apakah \(L_{2018}\) lebih dari atau kurang dari nilai sebenarnya?`,
          raw`\(a=1,b=5\), \(f\) turun (karena \(f'<0\)).`, raw`\(L_4\), \(n\), dan perbandingan.`,
          raw`(a) \(\Delta x=1\), titik kiri 1, 2, 3, 4: \(L_4=\frac13+\frac15+\frac17+\frac19=\frac{105+63+45+35}{315}=\frac{248}{315}\approx0{,}787\).<br>(b) \(f'(x)=-\frac2{(2x+1)^2}\), \(|f'(c)|\le\frac29\) (maks di \(c=1\)). \[|E_n|\le\frac{16}{2n}\cdot\frac29=\frac{16}{9n}<\frac1{1000}\iff n>\frac{16000}9\approx1777{,}8\Rightarrow n\ge1778.\](c) \(f\) monoton turun, sehingga persegi panjang dengan tinggi di ujung kiri selalu di atas kurva; jadi \(L_n\) melebihi integral. (Secara galat: \(E_{2018}=\frac{16}{4036}f'(c)<0\), dan nilai sebenarnya \(=L_{2018}+E_{2018}\lt L_{2018}\).)`,
          raw`(a) \(L_4=\frac{248}{315}\); (b) \(n=1778\) (atau lebih); (c) \(L_{2018}\) <b>lebih besar</b> dari nilai integral sebenarnya`)
      ]}
    ]
  });
})(window.ARSIP);
