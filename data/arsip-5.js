/* Arsip Soal & Pembahasan UAS MA1101 — bagian 5 (2025/2026, Mockup, Latihan) */
window.ARSIP = window.ARSIP || [];
(function (R) {
  const P = (n, q, d, t, j, a, x) => Object.assign({ n, q, d, t, j, a }, x || {});
  const raw = String.raw;

  R.push({
    id: "2025s1", title: "UAS 2025/2026 Sesi 1", info: "Senin, 22 Desember 2025, 120 menit. Bagian A (9 soal × nilai 3), Bagian B (2 soal × nilai 8). Pembahasan disusun penyusun (file sumber tanpa solusi).",
    parts: [
      { name: "Bagian A", items: [
        P("A1", raw`Cari \(y=f(x)\) yang memenuhi \(\frac{dy}{dx}=8x^{3/5}-3x^{1/2}\) dan \(f(1)=0\).`,
          raw`\(f'(x)=8x^{3/5}-3x^{1/2}\), \(f(1)=0\).`, raw`\(f(x)\).`,
          raw`\(f(x)=8\cdot\frac{x^{8/5}}{8/5}-3\cdot\frac{x^{3/2}}{3/2}+C=5x^{8/5}-2x^{3/2}+C\). \(f(1)=5-2+C=0\Rightarrow C=-3\).`,
          raw`\(f(x)=5x^{8/5}-2x^{3/2}-3\)`),
        P("A2", raw`\(f(x)=\int_1^{2x}\sqrt[3]{t^5-5}\,dt\). Tentukan \(f'(x)\) dan \(f'(1)\).`,
          raw`Batas atas \(u=2x\), \(u'=2\).`, raw`\(f'(x)\), \(f'(1)\).`,
          raw`TDK I + aturan rantai: \(f'(x)=\sqrt[3]{(2x)^5-5}\cdot2=2\sqrt[3]{32x^5-5}\). \(f'(1)=2\sqrt[3]{27}=6\).`,
          raw`\(f'(x)=2\sqrt[3]{32x^5-5}\) dan \(f'(1)=6\)`),
        P("A3", raw`\(f(x)=\ln(g(x)+x)\), \(g(4)=-3\), \(g'(4)=9\). Tentukan \(f'(4)\).`,
          raw`\(f'(x)=\frac{g'(x)+1}{g(x)+x}\).`, raw`\(f'(4)\).`,
          raw`\(f'(4)=\frac{9+1}{-3+4}=10\).`, raw`\(f'(4)=10\)`),
        P("A4", raw`Hitung \(\int_0^12x(x^2+1)^2dx\).`,
          raw`\(u=x^2+1\), \(du=2x\,dx\), batas \(1\to2\).`, raw`Nilai integral.`,
          raw`\(\int_1^2u^2du=\frac{u^3}3\Big|_1^2=\frac{8-1}3=\frac73\).`, raw`\(\frac73\)`),
        P("A5", raw`Tentukan \(\int_{-\pi/2}^{\pi/2}\left(x^2\sin(2x)+2\right)dx\).`,
          raw`\(g(x)=x^2\sin2x\) ganjil (\(g(-x)=-g(x)\)); selang simetris.`, raw`Nilai integral.`,
          raw`\(\int_{-\pi/2}^{\pi/2}x^2\sin2x\,dx=0\); \(\int_{-\pi/2}^{\pi/2}2\,dx=2\pi\).`, raw`\(2\pi\)`),
        P("A6", raw`Hitung \(\int_0^1(4x^3-2^x)dx\).`,
          raw`\(\int2^xdx=\frac{2^x}{\ln2}+C\).`, raw`Nilai integral.`,
          raw`\(\left[x^4-\frac{2^x}{\ln2}\right]_0^1=1-\frac{2-1}{\ln2}=1-\frac1{\ln2}\).`,
          raw`\(1-\dfrac1{\ln2}\ (\approx-0{,}443)\)`),
        P("A7", raw`Hitung \(\tan\!\left(\sin^{-1}\frac37\right)\).`,
          raw`\(\theta=\sin^{-1}\frac37\in(0,\frac\pi2)\), \(\sin\theta=\frac37\).`, raw`\(\tan\theta\).`,
          raw`Segitiga siku-siku: depan 3, miring 7, samping \(\sqrt{49-9}=\sqrt{40}=2\sqrt{10}\). \(\tan\theta=\frac3{2\sqrt{10}}=\frac{3\sqrt{10}}{20}\).`,
          raw`\(\tan(\sin^{-1}\frac37)=\frac{3\sqrt{10}}{20}\)`),
        P("A8", raw`\(\int_1^2\left(x^2+\frac1x\right)dx\) dihampiri dengan Metode Trapesium, galat \(E_n=\frac{(b-a)^3}{12n^2}f''(c)\), \(c\in[a,b]\). Tentukan suatu \(n\) agar \(|E_n|\le0{,}001\).`,
          raw`\(f(x)=x^2+\frac1x\), \(a=1,b=2\).`, raw`\(n\).`,
          raw`\(f''(x)=2+\frac2{x^3}\), turun pada \([1,2]\), sehingga \(|f''(c)|\le f''(1)=4\). Maka \(|E_n|\le\frac{1^3}{12n^2}\cdot4=\frac1{3n^2}\). Syarat \(\frac1{3n^2}\le0{,}001\iff n^2\ge333{,}3\iff n\ge19\) (karena \(18^2=324\), \(19^2=361\)).`,
          raw`Cukup \(n=19\) (atau sembarang \(n\ge19\))`),
        P("A9", raw`Daerah dibatasi \(y=b\), \(y=x^2\), dan \(x=0\) (\(b>0\), kuadran I). Tentukan \(b\) agar luasnya \(\frac94\).`,
          raw`Potong \(x^2=b\Rightarrow x=\sqrt b\).`, raw`\(b\).`,
          raw`\(L=\int_0^{\sqrt b}(b-x^2)dx=b^{3/2}-\frac{b^{3/2}}3=\frac23b^{3/2}=\frac94\Rightarrow b^{3/2}=\frac{27}8\Rightarrow b=\left(\frac{27}8\right)^{2/3}=\frac94\).`,
          raw`\(b=\frac94\)`)
      ]},
      { name: "Bagian B", items: [
        P("B1", raw`PD \(xy'+3y=e^{x^3}\), \(x<0\). (a) Solusi umum. (b) Solusi khusus jika \(y(-1)=e\). (c) Tentukan \(y\!\left(-\sqrt[3]{\ln2}\right)\).`,
          raw`PD linear orde satu.`, raw`(a)–(c).`,
          raw`(a) Bentuk baku: \(y'+\frac3xy=\frac{e^{x^3}}x\). Faktor integrasi: \(e^{\int3/x\,dx}=e^{3\ln|x|}=|x|^3\); cukup pakai \(x^3\) (berbeda tanda konstan saja). Kalikan PD asal dengan \(x^2\): \(x^3y'+3x^2y=x^2e^{x^3}\iff(x^3y)'=x^2e^{x^3}\). Integralkan (\(u=x^3\)): \(x^3y=\frac13e^{x^3}+C\), sehingga \[y=\frac{e^{x^3}}{3x^3}+\frac C{x^3}.\](b) \(y(-1)=\frac{e^{-1}}{-3}+\frac C{-1}=e\Rightarrow C=-e-\frac1{3e}\). Jadi \(y=\dfrac{e^{x^3}-3e-\frac1e}{3x^3}\).<br>(c) \(x=-\sqrt[3]{\ln2}\Rightarrow x^3=-\ln2\), \(e^{x^3}=\frac12\): \[y=\frac{\frac12-3e-\frac1e}{-3\ln2}=\frac{e+\frac1{3e}-\frac16}{\ln2}.\]`,
          raw`(a) \(y=\frac{e^{x^3}}{3x^3}+\frac C{x^3}\); (b) \(C=-e-\frac1{3e}\); (c) \(y=\dfrac{e+\frac1{3e}-\frac16}{\ln2}\approx3{,}86\)`),
        P("B2", raw`Kabel dengan kepadatan 2 kg/m (\(g=10\) m/s², jadi berat 20 N/m) dipakai menarik pegas (panjang alami 5 m, \(k=10\) N/m) yang ujung bawahnya tertanam di lantai. Kabel melewati katrol di ketinggian 15 m (gambar: 5 m + 10 m). (a) Mula-mula kabel terjuntai sampai ujungnya menyentuh lantai; hitung kerja menarik ujung kabel sampai ketinggian 5 m (pegas belum tertarik). (b) Di ketinggian 5 m kabel tersangkut ujung atas pegas; tentukan gaya untuk menarik pegas dan kabel hingga ketinggian 7 m. (c) Usaha total dari lantai hingga ketinggian 15 m.`,
          raw`Saat ujung kabel di ketinggian \(h\), panjang kabel yang menggantung \(=15-h\), beratnya \(20(15-h)\) N. Untuk \(h\ge5\), pegas teregang \(h-5\), gaya pegas \(10(h-5)\) N.`, raw`(a) \(W_{0\to5}\), (b) \(F(7)\), (c) \(W_{0\to15}\).`,
          raw`(a) \(W_1=\int_0^520(15-h)\,dh=20\left[15h-\frac{h^2}2\right]_0^5=20(75-12{,}5)=1250\) J.<br>(b) \(F(h)=20(15-h)+10(h-5)\) untuk \(5\le h\le15\). \(F(7)=20\cdot8+10\cdot2=160+20=180\) N.<br>(c) \(W_2=\int_5^{15}[20(15-h)+10(h-5)]dh=20\cdot\frac{10^2}2+10\cdot\frac{10^2}2=1000+500=1500\) J. Total \(W=1250+1500=2750\) J.`,
          raw`(a) 1250 J; (b) 180 N; (c) 2750 J`)
      ]}
    ]
  });
  R.push({
    id: "2025s2", title: "UAS 2025/2026 Sesi 2", info: "Senin, 22 Desember 2025, 120 menit. Pembahasan disusun penyusun (file sumber tanpa solusi).",
    parts: [
      { name: "Bagian A", items: [
        P("A1", raw`Tentukan \(\int2\left(x^{-2}+\sqrt{x^3}\right)dx\).`,
          raw`\(\sqrt{x^3}=x^{3/2}\).`, raw`Antiturunan.`,
          raw`\(2\left(\frac{x^{-1}}{-1}+\frac{x^{5/2}}{5/2}\right)+C\).`,
          raw`\(-\dfrac2x+\dfrac45x^{5/2}+C\)`),
        P("A2", raw`Grafik \(f\): setengah lingkaran atas berjari-jari 1 berpusat di \(O\) pada \([-1,1]\), lalu garis lurus dari \((1,0)\) ke \((3,-1)\). Tentukan \(\int_0^2f\) dengan luas bertanda.`,
          raw`Pada \([0,1]\): seperempat lingkaran; pada \([1,2]\): garis dari \((1,0)\) ke \((2,-\frac12)\).`, raw`\(\int_0^2f\).`,
          raw`\(\int_0^1f=\frac14\pi(1)^2=\frac\pi4\); \(\int_1^2f=-\frac12\cdot1\cdot\frac12=-\frac14\).`,
          raw`\(\int_0^2f=\frac\pi4-\frac14\)`),
        P("A3", raw`\(f(x)=e^{x^2+3x+1}\). Tentukan \(f'(0)\).`,
          raw`\(f'(x)=(2x+3)e^{x^2+3x+1}\).`, raw`\(f'(0)\).`,
          raw`\(f'(0)=3e^1\).`, raw`\(f'(0)=3e\)`),
        P("A4", raw`Hitung \(\int_0^{\sqrt{\pi/2}}2x\cos(x^2)dx\).`,
          raw`\(u=x^2\), batas \(0\to\frac\pi2\).`, raw`Nilai.`,
          raw`\(\int_0^{\pi/2}\cos u\,du=\sin\frac\pi2-0=1\).`, raw`1`),
        P("A5", raw`\(f\) genap, \(g\) ganjil, \(\int_0^4f=5\), \(\int_0^4g=4\). Hitung \(\int_{-4}^4\big(g(x)+f(-x)\big)dx\).`,
          raw`\(f(-x)=f(x)\); integral fungsi ganjil pada selang simetris \(=0\).`, raw`Nilai integral.`,
          raw`\(\int_{-4}^4g=0\); \(\int_{-4}^4f(-x)dx=\int_{-4}^4f=2\cdot5=10\).`, raw`10`,
          { jb: raw`Nilai \(\int_0^4g=4\) tidak dipakai — \(g\) ganjil sehingga integralnya pada \([-4,4]\) nol.` }),
        P("A6", raw`\(f(x)=e^{2x}+8\) memiliki invers. Tentukan \((f^{-1})'(9)\).`,
          raw`\(f'(x)=2e^{2x}\).`, raw`\((f^{-1})'(9)\).`,
          raw`\(e^{2x}+8=9\Rightarrow x=0\). \((f^{-1})'(9)=\frac1{f'(0)}=\frac12\).`, raw`\(\frac12\)`),
        P("A7", raw`\(f(x)=12\sinh x-6\cosh x\). Hitung \(f'(\ln3)\) (bilangan bulat).`,
          raw`\(f'(x)=12\cosh x-6\sinh x\); \(\cosh(\ln3)=\frac{3+1/3}2=\frac53\), \(\sinh(\ln3)=\frac{3-1/3}2=\frac43\).`, raw`\(f'(\ln3)\).`,
          raw`\(12\cdot\frac53-6\cdot\frac43=20-8=12\).`, raw`\(f'(\ln3)=12\)`),
        P("A8", raw`Tentukan batas atas galat mutlak hampiran \(\int_{-2}^4f\) dengan Metode Riemann Tengah \(n=6\), jika \(f'(x)=\frac6{(x+4)^2}\) dan \(E_n=\frac{(b-a)^3}{24n^2}f''(c)\).`,
          raw`\(f''(x)=-\frac{12}{(x+4)^3}\); pada \([-2,4]\), \(x+4\in[2,8]\).`, raw`Batas atas \(|E_6|\).`,
          raw`\(|f''(c)|\le\frac{12}{2^3}=\frac32\). \(|E_6|\le\frac{6^3}{24\cdot36}\cdot\frac32=\frac{216}{864}\cdot\frac32=\frac14\cdot\frac32=\frac38\).`,
          raw`\(|E_6|\le\frac38\)`),
        P("A9", raw`\(D\) dibatasi \(y=\sqrt{x+2}\), \(x=\sqrt{2y}\), dan sumbu-\(x\) (titik \((-2,0)\) dan \((2,2)\)). Hitung luas \(D\).`,
          raw`Iris horizontal: kiri \(x=y^2-2\), kanan \(x=\sqrt{2y}\), \(0\le y\le2\).`, raw`Luas.`,
          raw`\[L=\int_0^2\left(\sqrt{2y}-y^2+2\right)dy=\left[\tfrac{2\sqrt2}3y^{3/2}-\tfrac{y^3}3+2y\right]_0^2=\tfrac{2\sqrt2\cdot2\sqrt2}3-\tfrac83+4=\tfrac83-\tfrac83+4=4.\]`,
          raw`Luas \(D=4\)`)
      ]},
      { name: "Bagian B", items: [
        P("B1", raw`\(R\) di kuadran I dibatasi \(y=\sqrt x\), \(x=4\), sumbu-\(x\). (a) Sketsa. (b) \(R\) alas benda pejal setinggi 3; hitung volumenya. (c) Volume jika \(R\) diputar mengelilingi \(x=4\).`,
          raw`\(0\le x\le4\), \(0\le y\le\sqrt x\).`, raw`(b), (c).`,
          raw`(a) Daerah di bawah kurva akar dari \((0,0)\) ke \((4,2)\), dibatasi garis tegak \(x=4\).<br>(b) Luas alas \(A=\int_0^4\sqrt x\,dx=\frac23\cdot8=\frac{16}3\); benda berupa prisma tegak: \(V=3A=16\).<br>(c) Kulit tabung, jari-jari \(4-x\), tinggi \(\sqrt x\): \(V=2\pi\int_0^4(4-x)\sqrt x\,dx=2\pi\left[\frac83x^{3/2}-\frac25x^{5/2}\right]_0^4=2\pi\left(\frac{64}3-\frac{64}5\right)=\frac{256\pi}{15}\).`,
          raw`(b) 16 satuan volume; (c) \(\frac{256\pi}{15}\)`),
        P("B2", raw`Danau mula-mula bebas polutan; konsentrasi \(y(t)\) (mg/L) memenuhi \(\frac{dy}{dt}=5-ky\). (a) Solusi khusus. (b) Jika setelah 20 hari konsentrasi = setengah konsentrasi jenuh \(\lim_{t\to\infty}y\), tentukan \(k\). (c) Agar konsentrasi tidak melebihi 20 mg/L, buktikan pencemaran harus dihentikan paling lambat \(t=\frac{20}{\ln2}\ln\frac5{5-\ln2}\approx4{,}3\) hari.`,
          raw`\(y(0)=0\), \(k>0\).`, raw`(a)–(c).`,
          raw`(a) Pisah peubah: \(\frac{dy}{5-ky}=dt\Rightarrow-\frac1k\ln|5-ky|=t+C_1\Rightarrow5-ky=Ae^{-kt}\). \(y(0)=0\Rightarrow A=5\). Maka \(y(t)=\frac5k\left(1-e^{-kt}\right)\).<br>(b) Konsentrasi jenuh \(=\lim_{t\to\infty}y=\frac5k\). \(y(20)=\frac5{2k}\Rightarrow1-e^{-20k}=\frac12\Rightarrow e^{-20k}=\frac12\Rightarrow k=\frac{\ln2}{20}\).<br>(c) \(y\) naik (karena \(y'=5e^{-kt}>0\)), jadi cari \(t\) saat \(y=20\): \(\frac5k(1-e^{-kt})=20\Rightarrow1-e^{-kt}=4k=\frac{\ln2}5\Rightarrow e^{-kt}=\frac{5-\ln2}5\). Jadi \(t=\frac1k\ln\frac5{5-\ln2}=\frac{20}{\ln2}\ln\frac5{5-\ln2}\approx\frac{20}{0{,}693}(0{,}149)\approx4{,}3\) hari. Setelah itu \(y>20\), sehingga pencemaran harus dihentikan paling lambat saat itu. \(\blacksquare\)`,
          raw`(a) \(y=\frac5k(1-e^{-kt})\); (b) \(k=\frac{\ln2}{20}\) per hari; (c) terbukti, \(t\approx4{,}3\) hari`)
      ]}
    ]
  });
  R.push({
    id: "mock23", title: "Mockup UAS 2023 – Bagian A", info: "Mockup Pak Aleams Barra. Soal isian singkat. Pembahasan disusun penyusun.",
    parts: [
      { name: "Bagian A", items: [
        P("1", raw`\(f(x)=(x-1)^2(x-3)\). (a) Maksimum lokal terjadi di \(x=?\) (b) Minimum lokal terjadi di \(x=?\)`,
          raw`\(f'(x)=2(x-1)(x-3)+(x-1)^2=(x-1)(3x-7)\).`, raw`Lokasi ekstrem lokal.`,
          raw`Titik stasioner \(x=1,x=\frac73\). Tanda \(f'\): \(+\) pada \((-\infty,1)\), \(-\) pada \((1,\frac73)\), \(+\) pada \((\frac73,\infty)\). Uji turunan pertama: maks lokal di \(x=1\) (\(f=0\)), min lokal di \(x=\frac73\) (\(f=-\frac{32}{27}\)).`,
          raw`(a) \(x=1\); (b) \(x=\frac73\)`),
        P("2", raw`Grafik \(f\) berupa ruas-ruas garis melalui \((0,1),(2,3),(3,3),(5,0),(7,-3),(9,-2)\). Hitung (a) \(\int_1^5f\) (b) \(\int_3^9|f|\).`,
          raw`\(f(1)=2\); \(f\) linear pada tiap ruas.`, raw`Dua integral.`,
          raw`(a) \([1,2]\): trapesium \(\frac{2+3}2=2{,}5\); \([2,3]\): 3; \([3,5]\): segitiga \(\frac12\cdot2\cdot3=3\). Total 8,5.<br>(b) \([3,5]\): 3; \([5,7]\): segitiga \(\frac12\cdot2\cdot3=3\); \([7,9]\): trapesium \(\frac{3+2}2\cdot2=5\). Total 11.`,
          raw`(a) 8,5; (b) 11`),
        P("3", raw`\(F(x)=\int_0^x\frac1{1+t^2}dt\), \(G(x)=\int_{2\sin x}^0\cos(t^2)dt\). Tentukan (a) \(F'(0)\) (b) \(G'(0)\).`,
          raw`\(G(x)=-\int_0^{2\sin x}\cos(t^2)dt\).`, raw`\(F'(0),G'(0)\).`,
          raw`\(F'(x)=\frac1{1+x^2}\Rightarrow F'(0)=1\). \(G'(x)=-\cos(4\sin^2x)\cdot2\cos x\Rightarrow G'(0)=-1\cdot2=-2\).`,
          raw`(a) 1; (b) \(-2\)`),
        P("4", raw`\(y=\frac{\sqrt{x^2+1}}{(x-1)^2}\), sehingga \(\ln y=a\ln(x^2+1)+b\ln(x-1)\). (a) \(ab=?\) (b) Jika \(\frac{dy}{dx}=y\cdot f(x)\), maka \(f(x)=?\)`,
          raw`Sifat logaritma (\(x>1\)).`, raw`\(ab\), \(f(x)\).`,
          raw`\(\ln y=\frac12\ln(x^2+1)-2\ln(x-1)\): \(a=\frac12\), \(b=-2\), \(ab=-1\). Turunan logaritmik: \(\frac{y'}y=\frac x{x^2+1}-\frac2{x-1}\).`,
          raw`(a) \(ab=-1\); (b) \(f(x)=\dfrac x{x^2+1}-\dfrac2{x-1}\)`),
        P("5", raw`\(f(x)=2^x-x^2\). (a) \(f'(x)\) (b) \(\int f(x)dx\).`,
          raw`\((a^x)'=a^x\ln a\).`, raw`\(f'\), \(\int f\).`,
          raw`Langsung dari rumus.`,
          raw`(a) \(f'(x)=2^x\ln2-2x\); (b) \(\int f\,dx=\dfrac{2^x}{\ln2}-\dfrac{x^3}3+C\)`)
      ]}
    ]
  });

  R.push({
    id: "mock25", title: "Mockup UAS 2025", info: "Mockup Pak Aleams Barra. Bagian A (9 soal) dan Bagian B (2 soal). Pembahasan disusun penyusun.",
    parts: [
      { name: "Bagian A", items: [
        P("A1", raw`Tentukan turunan \(F(x)=\int_1^{x^2}\frac1{t^3+1}dt\).`,
          raw`Batas atas \(x^2\).`, raw`\(F'(x)\).`,
          raw`\(F'(x)=\frac1{(x^2)^3+1}\cdot2x\).`, raw`\(F'(x)=\dfrac{2x}{x^6+1}\)`),
        P("A2", raw`\(p\) periodik dengan periode 2, \(\int_1^3p=-2\); \(g\) genap, \(\int_{-2}^0g=5\). Hitung \(\int_0^2(2p(x)+g(x))dx\).`,
          raw`Integral fungsi periodik sepanjang satu periode sama di mana pun; \(\int_0^2g=\int_{-2}^0g\).`, raw`Nilai integral.`,
          raw`\(\int_0^2p=\int_1^3p=-2\); \(\int_0^2g=5\). Hasil \(2(-2)+5=1\).`, raw`1`),
        P("A3", raw`Dengan metode trapesium \(n=5\), taksir luas di bawah \(y=2^x\) pada \([0,5]\).`,
          raw`\(h=1\); nilai 1, 2, 4, 8, 16, 32.`, raw`\(T_5\).`,
          raw`\(T_5=\frac12[1+2(2+4+8+16)+32]=\frac12(93)=\frac{93}2\).`,
          raw`\(T_5=46{,}5\) (nilai eksak \(\frac{31}{\ln2}\approx44{,}7\))`),
        P("A4", raw`Nilai rata-rata \(f(x)=\frac1{1+x^2}\) pada \([0,\sqrt3]\).`,
          raw`\(\int\frac{dx}{1+x^2}=\tan^{-1}x\).`, raw`\(f_{\text{rata}}\).`,
          raw`\(\frac1{\sqrt3}\left[\tan^{-1}\sqrt3-0\right]=\frac1{\sqrt3}\cdot\frac\pi3\).`,
          raw`\(\dfrac\pi{3\sqrt3}=\dfrac{\pi\sqrt3}9\)`),
        P("A5", raw`Gunakan turunan logaritmik untuk menurunkan \(y=x^x\).`,
          raw`\(x>0\), \(\ln y=x\ln x\).`, raw`\(y'\).`,
          raw`\(\frac{y'}y=\ln x+1\Rightarrow y'=x^x(\ln x+1)\).`, raw`\(y'=x^x(\ln x+1)\)`),
        P("A6", raw`Hitung \(\cosh(0)+\cos^{-1}(\cos(-\pi))\).`,
          raw`\(\cosh0=1\); \(\cos(-\pi)=-1\); \(\cos^{-1}(-1)=\pi\).`, raw`Nilai.`,
          raw`\(1+\pi\).`, raw`\(1+\pi\)`,
          { jb: raw`\(\cos^{-1}(\cos(-\pi))\ne-\pi\), karena range \(\cos^{-1}\) adalah \([0,\pi]\).` }),
        P("A7", raw`\(f\) terdiferensialkan dan naik; \(f(2)=5\), \(f'(2)=3\), \(f(5)=12\), \(f'(5)=4\). Tentukan \((f^{-1})'(5)\).`,
          raw`\(f(2)=5\Rightarrow f^{-1}(5)=2\).`, raw`\((f^{-1})'(5)\).`,
          raw`\(\frac1{f'(2)}=\frac13\).`, raw`\(\frac13\)`,
          { jb: raw`\(f'(5)\) tidak dipakai.` }),
        P("A8", raw`Pegas (Hukum Hooke): untuk meregang 0,20 m diperlukan gaya 10 N. Hitung usaha meregangkan dari panjang alami hingga 0,50 m.`,
          raw`\(F=kx\), \(10=0{,}2k\Rightarrow k=50\) N/m.`, raw`\(W\).`,
          raw`\(W=\int_0^{0{,}5}50x\,dx=25(0{,}25)=6{,}25\) J.`, raw`\(W=6{,}25\) J`),
        P("A9", raw`Luas di bawah \(y=x^2\) pada \([0,2]\) sebagai limit jumlah Riemann kiri (\(n\) subselang) berbentuk \(\lim_{n\to\infty}\frac{p(n)}{q(n)}\). Tentukan polinom \(p(n)\) dan \(q(n)\).`,
          raw`\(\Delta x=\frac2n\), titik kiri \(x_i=\frac{2i}n\), \(i=0,\dots,n-1\); \(\sum_{i=0}^{n-1}i^2=\frac{(n-1)n(2n-1)}6\).`, raw`\(p(n),q(n)\).`,
          raw`\(L_n=\sum_{i=0}^{n-1}\frac{4i^2}{n^2}\cdot\frac2n=\frac8{n^3}\cdot\frac{(n-1)n(2n-1)}6=\frac{4(n-1)(2n-1)}{3n^2}\).`,
          raw`\(p(n)=4(n-1)(2n-1)=8n^2-12n+4\) dan \(q(n)=3n^2\) (limit \(\frac83\))`)
      ]},
      { name: "Bagian B", items: [
        P("B1", raw`\(D\) dibatasi \(y=\ln x\), \(y=-1\), dan \(x=2\). (a) Hitung luas \(D\). (b) Hitung volume benda putar \(D\) terhadap \(y=1\).`,
          raw`\(\ln x=-1\Rightarrow x=\frac1e\); untuk \(\frac1e\le x\le2\): \(-1\le y\le\ln x\), dan \(\ln x\le\ln2<1\).`, raw`Luas, volume.`,
          raw`(a) \(L=\int_{1/e}^2(\ln x+1)dx=\big[x\ln x-x+x\big]_{1/e}^2=\big[x\ln x\big]_{1/e}^2=2\ln2+\frac1e\).<br>(b) Cincin: \(R=1-(-1)=2\), \(r=1-\ln x\). \(V=\pi\int_{1/e}^2\left[4-(1-\ln x)^2\right]dx\). Gunakan \(\int\ln x=x\ln x-x\), \(\int\ln^2x=x\ln^2x-2x\ln x+2x\): \[\int(1-\ln x)^2dx=5x-4x\ln x+x\ln^2x.\] Dari \(\frac1e\) ke 2: \((10-8\ln2+2\ln^22)-\frac{10}e\). Dan \(\int_{1/e}^24\,dx=8-\frac4e\). Jadi \[V=\pi\left(\frac6e-2+8\ln2-2\ln^22\right)\approx15{,}05.\]`,
          raw`(a) \(2\ln2+\frac1e\); (b) \(V=\pi\left(\frac6e-2+8\ln2-2\ln^22\right)\)`),
        P("B2", raw`Tangki mula-mula berisi 100 L air murni. Larutan garam 2 kg/L masuk 3 L/menit; larutan tercampur rata keluar 2 L/menit. \(y(t)\) garam (kg), \(V(t)\) volume (L), \(c=y/V\). (a) Tulis dua PD untuk \(V\) dan \(y\). (b) Tanpa mencari \(y\), tunjukkan \(\frac{dc}{dt}+\frac3{100+t}c=\frac6{100+t}\), \(c(0)=0\). (c) Kapan konsentrasi menjadi \(\frac34\) gram per liter?`,
          raw`\(V(0)=100\), \(y(0)=0\).`, raw`(a)–(c).`,
          raw`(a) \(\frac{dV}{dt}=3-2=1\) (\(V=100+t\)); \(\frac{dy}{dt}=2\cdot3-\frac yV\cdot2=6-\frac{2y}{100+t}\).<br>(b) \(c=\frac yV\Rightarrow c'=\frac{y'}V-\frac{yV'}{V^2}=\frac{6-2c}V-\frac cV=\frac{6-3c}{100+t}\). Jadi \(c'+\frac3{100+t}c=\frac6{100+t}\), \(c(0)=\frac0{100}=0\). \(\blacksquare\)<br>(c) Faktor integrasi \((100+t)^3\): \(\big((100+t)^3c\big)'=6(100+t)^2\Rightarrow(100+t)^3c=2(100+t)^3+K\); \(c(0)=0\Rightarrow K=-2\cdot10^6\): \[c(t)=2-\frac{2\cdot10^6}{(100+t)^3}\text{ kg/L}.\] Secara harfiah \(\frac34\) g/L \(=0{,}00075\) kg/L: \((100+t)^3=\frac{2\cdot10^6}{1{,}99925}\Rightarrow t=100\left(\sqrt[3]{\frac{8000}{7997}}-1\right)\approx0{,}0125\) menit (\(\approx0{,}75\) detik).`,
          raw`\(c(t)=2-\frac{2\cdot10^6}{(100+t)^3}\); untuk \(\frac34\) kg/L: \(t=100\left(\frac2{\sqrt[3]5}-1\right)\approx17\) menit (jika benar-benar gram/L: \(\approx0{,}0125\) menit)`,
          { k: raw`Karena satuan larutan masuk adalah kg/L, kemungkinan besar yang dimaksud \(\frac34\) <b>kg</b>/L. Maka \(2-\frac{2\cdot10^6}{(100+t)^3}=\frac34\Rightarrow(100+t)^3=1{,}6\cdot10^6\Rightarrow t=100\left(\frac2{\sqrt[3]5}-1\right)\approx16{,}96\) menit.` })
      ]}
    ]
  });
  R.push({
    id: "latihan", title: "Latihan Soal UAS", info: "Latihan Pak Aleams Barra. Pilihan ganda (6 soal). Pembahasan disusun penyusun.",
    parts: [
      { name: "Pilihan Ganda", items: [
        P("1", raw`Misalkan \(C>0\). Solusi PD \(\frac{dy}{dx}=xy\) adalah ... (a) \(C+e^{x^2/2}\) (b) \(e^{(x+C)^2/2}\) (c) \(\sqrt{Ce^{x^2}}\) (d) \(\sqrt{e^{x^2}+C}\) (e) \(\sqrt{e^{2x}}+C\)`,
          raw`PD terpisahkan.`, raw`Bentuk solusi.`,
          raw`\(\frac{dy}y=x\,dx\Rightarrow\ln|y|=\frac{x^2}2+K\Rightarrow y=Ae^{x^2/2}\). Pilihan (c): \(\sqrt{Ce^{x^2}}=\sqrt C\,e^{x^2/2}\ \checkmark\) (cek: \(y'=x\sqrt Ce^{x^2/2}=xy\)).`,
          raw`Jawaban: <b>(c)</b>`),
        P("2", raw`Grafik \(f\): \(f(0)=-2\), turun ke minimum \(\approx-4\) di \(x=2\), lalu naik memotong sumbu-\(x\) di \(x=6\), maksimum \(\approx1{,}3\) di \(x=8\). \(h(x)=\int_0^xf(t)dt\). Pernyataan yang benar? (a) \(h''(6)\lt h'(6)\lt h(6)\) (b) \(h(6)\lt h''(6)\lt h'(6)\) (c) \(h(6)\lt h'(6)\lt h''(6)\) (d) \(h'(6)\lt h''(6)\lt h(6)\) (e) \(h'(6)\lt h(6)\lt h''(6)\)`,
          raw`\(h'=f\), \(h''=f'\).`, raw`Urutan.`,
          raw`\(h(6)=\int_0^6f<0\) (\(f<0\) pada \([0,6)\)); \(h'(6)=f(6)=0\); \(h''(6)=f'(6)>0\) (grafik naik di \(x=6\)). Jadi \(h(6)\lt h'(6)\lt h''(6)\).`,
          raw`Jawaban: <b>(c)</b>`),
        P("3", raw`Populasi tumbuh eksponensial; dalam 20 tahun menjadi 4 kali. Berapa tahun hingga menjadi 3 kali? (a) 15 (b) \(10\frac{\ln3}{\ln2}\) (c) \(10(\ln3-\ln2)\) (d) \(10\frac{\ln3}{\ln4}\) (e) \(10(\ln4-\ln3)\)`,
          raw`\(y=y_0e^{kt}\), \(e^{20k}=4\).`, raw`\(t\) dengan \(e^{kt}=3\).`,
          raw`\(k=\frac{\ln4}{20}=\frac{\ln2}{10}\); \(t=\frac{\ln3}k=\frac{10\ln3}{\ln2}\approx15{,}85\).`,
          raw`Jawaban: <b>(b)</b>`),
        P("4", raw`Grafik \(f\): konstan \(-1\) pada \([-1,2]\), garis dari \((2,-1)\) ke \((5,2)\), garis dari \((5,2)\) ke \((9,0)\). Nilai \(\int_{-1}^9(3f(x)+2)dx\)? (a) 7,5 (b) 9,5 (c) 27,5 (d) 47 (e) 48,5`,
          raw`Luas bertanda tiap ruas.`, raw`Nilai integral.`,
          raw`\(\int_{-1}^2f=-3\); \(\int_2^5f=\frac{-1+2}2\cdot3=1{,}5\); \(\int_5^9f=\frac12\cdot4\cdot2=4\). \(\int_{-1}^9f=2{,}5\). Maka \(3(2{,}5)+2(10)=27{,}5\).`,
          raw`Jawaban: <b>(c)</b>`),
        P("5", raw`\(\int_a^b\frac{x-5}{x-4}dx=\lim_{n\to\infty}\sum_{k=1}^n\frac k{kn+n^2}\). Maka \(a+b=\dots\) (a) 1 (b) 3 (c) 7 (d) 11 (e) 15`,
          raw`\(\frac k{kn+n^2}=\frac1n\cdot\frac{k/n}{k/n+1}\).`, raw`\(a+b\).`,
          raw`Limit \(=\int_0^1\frac u{u+1}du\). Dengan \(u=x-5\): \(\frac{x-5}{x-4}\), dan \(u\in[0,1]\iff x\in[5,6]\). Jadi \(a=5,b=6\).`,
          raw`Jawaban: <b>(d)</b> \(a+b=11\)`),
        P("6", raw`\(f(x)=x^5+x^3-x^2+2x\). Maka \((f^{-1})'(-5)=\dots\) (a) \(\frac1{15}\) (b) \(\frac1{17}\) (c) \(\frac1{19}\) (d) \(\frac1{21}\) (e) \(\frac1{23}\)`,
          raw`\(f'(x)=5x^4+3x^2-2x+2\).`, raw`\((f^{-1})'(-5)\).`,
          raw`\(f(-1)=-1-1-1-2=-5\Rightarrow f^{-1}(-5)=-1\). \(f'(-1)=5+3+2+2=12\). Maka \((f^{-1})'(-5)=\frac1{12}\).`,
          raw`Jawaban: \(\frac1{12}\) (tidak ada di pilihan)`,
          { k: raw`Hasil \(\frac1{12}\) tidak ada di pilihan. Kemungkinan ada salah ketik pada soal atau pilihan jawaban. Jawaban yang benar secara matematis untuk soal sebagaimana tertulis adalah \(\frac1{12}\).` })
      ]}
    ]
  });
})(window.ARSIP);
