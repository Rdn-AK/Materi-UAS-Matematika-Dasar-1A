/* Arsip Soal & Pembahasan UAS MA1101 — bagian 4 (2024/2025) */
window.ARSIP = window.ARSIP || [];
(function (R) {
  const P = (n, q, d, t, j, a, x) => Object.assign({ n, q, d, t, j, a }, x || {});
  const raw = String.raw;

  R.push({
    id: "2024s1", title: "UAS 2024/2025 Sesi 1 (Δ)", info: "Kamis, 9 Januari 2025. Bagian A (8 soal), B (6 soal), C (2 soal).",
    parts: [
      { name: "Bagian A", items: [
        P("A1", raw`\(f\) kontinu pada \([a,b]\), \(F\) antiturunan \(f\) dengan \(F(b)=18\), \(F(a)=5\). Tentukan \(\int_a^bf\).`,
          raw`TDK II.`, raw`\(\int_a^bf\).`,
          raw`\(\int_a^bf=F(b)-F(a)=13\).`, raw`13`),
        P("A2", raw`\(f(x)=-1\ (0\le x<2)\), \(4\ (2\le x\le6)\), 0 lainnya. Tentukan \(\int_0^6f\).`,
          raw`Fungsi tangga.`, raw`Integral.`,
          raw`\(\int_0^2(-1)+\int_2^64=-2+16=14\).`, raw`14`),
        P("A3", raw`Tabel: \(x=1;\ 1\tfrac12;\ 2;\ 2\tfrac12;\ 3\) dan \(f(x)=5;3;2;4;7\). Hampiran Riemann Kanan \(n=4\) untuk \(\int_1^3f\).`,
          raw`\(\Delta x=\frac12\).`, raw`\(R_4\).`,
          raw`\(\frac12(3+2+4+7)=8\).`, raw`8`),
        P("A4", raw`Nyatakan dengan integral luas daerah di kuadran I yang dibatasi \(y=x^2+3\), \(y=-x^2+21\), dan sumbu-\(y\).`,
          raw`Potong: \(2x^2=18\Rightarrow x=3\).`, raw`Integral luas.`,
          raw`\(L=\int_0^3\left[(21-x^2)-(x^2+3)\right]dx=\int_0^3(18-2x^2)dx\) (nilainya \(54-18=36\)).`,
          raw`\(L=\displaystyle\int_0^3(18-2x^2)\,dx=36\)`),
        P("A5", raw`Jika \(y=\ln(x^2-4)\), tentukan \(\frac{dy}{dx}\).`,
          raw`Aturan rantai.`, raw`\(y'\).`,
          raw`\(y'=\frac{2x}{x^2-4}\).`, raw`\(\frac{dy}{dx}=\frac{2x}{x^2-4}\)`),
        P("A6", raw`\(f(x)=\sqrt{x+9}\) dan \((7,4)\) pada grafik \(f\). Tentukan \((f^{-1})'(4)\).`,
          raw`\(f(7)=4\), \(f'(x)=\frac1{2\sqrt{x+9}}\).`, raw`\((f^{-1})'(4)\).`,
          raw`\((f^{-1})'(4)=\frac1{f'(7)}=\frac1{1/8}=8\). (Cek: \(f^{-1}(y)=y^2-9\), turunannya \(2y=8\).)`,
          raw`8`),
        P("A7", raw`Jika \(\int_5^{15}\frac1{x\ln2}dx=\log_2b\), tentukan \(b\).`,
          raw`\(\log_2u=\frac{\ln u}{\ln2}\).`, raw`\(b\).`,
          raw`\(\frac{\ln15-\ln5}{\ln2}=\frac{\ln3}{\ln2}=\log_23\).`, raw`\(b=3\)`),
        P("A8", raw`Jika \(a=\ln3\), maka \(\cosh a=\frac pq\). Tentukan \(p,q\).`,
          raw`\(\cosh a=\frac{e^a+e^{-a}}2\).`, raw`\(\frac pq\).`,
          raw`\(\frac{3+\frac13}2=\frac{10}6=\frac53\).`, raw`\(p=5,\ q=3\)`)
      ]},
      { name: "Bagian B", items: [
        P("B1", raw`\(F(x)=\int_1^{x^2+x}\sqrt{3+t^2}\,dt\). Tentukan selang terbesar di mana \(F\) naik.`,
          raw`\(F'(x)=\sqrt{3+(x^2+x)^2}\,(2x+1)\).`, raw`Selang naik.`,
          raw`Faktor akar selalu positif, jadi \(F'>0\iff2x+1>0\iff x>-\frac12\).`,
          raw`\(F\) naik pada \(\left(-\frac12,\infty\right)\)`),
        P("B2", raw`\(f(x)=\pi\cos3x\) pada \(I=[-\frac\pi3,\frac\pi3]\). Tentukan \(c\in I\) yang memenuhi Teorema Nilai Rata-rata untuk integral.`,
          raw`\(f\) kontinu pada \(I\).`, raw`\(c\).`,
          raw`\(f_{\text{rata}}=\frac1{2\pi/3}\cdot\pi\cdot\frac13\sin3x\Big|_{-\pi/3}^{\pi/3}=0\). \(\pi\cos3c=0\Rightarrow3c=\pm\frac\pi2\Rightarrow c=\pm\frac\pi6\).`,
          raw`\(c=-\frac\pi6\) atau \(c=\frac\pi6\)`),
        P("B3", raw`Sketsa daerah di kuadran I yang dibatasi \(y=\sqrt{1-x^2}\), sumbu-\(x\), dan sumbu-\(y\); daerah diputar terhadap sumbu-\(x\). Nyatakan volumenya dalam integral.`,
          raw`Daerah = seperempat lingkaran satuan; metode cakram, jari-jari \(\sqrt{1-x^2}\).`, raw`Integral volume.`,
          raw`\(\Delta V\approx\pi(1-x^2)\Delta x\), \(V=\pi\int_0^1(1-x^2)dx=\frac{2\pi}3\) (setengah bola berjari-jari 1).`,
          raw`\(V=\displaystyle\int_0^1\pi(1-x^2)\,dx\ \left(=\tfrac{2\pi}3\right)\)`,
          { k: raw`Pembahasan sumber memakai kurva \(y=\sqrt{1-x}\) (sesuai gambar pada pembahasan), sehingga memperoleh \(V=\int_0^1\pi(1-x)dx=\frac\pi2\). Gunakan yang sesuai dengan soal yang Anda terima.` }),
        P("B4", raw`Tentukan titik \((a,b)\) pada kurva \(y=e^{x/2}\) yang gradien garis singgungnya 2.`,
          raw`\(y'=\frac12e^{x/2}\).`, raw`\((a,b)\).`,
          raw`\(\frac12e^{a/2}=2\Rightarrow e^{a/2}=4\Rightarrow a=2\ln4=4\ln2\); \(b=e^{a/2}=4\).`,
          raw`\((a,b)=(4\ln2,\ 4)\)`),
        P("B5", raw`\(T(t)=R+60e^{kt}\) (suhu benda, \(R\) suhu ruang konstan). Setelah 1 jam 60°C, setelah 2 jam 45°C. Tentukan \(R\).`,
          raw`\(T(1)=60\), \(T(2)=45\).`, raw`\(R\).`,
          raw`Kurangkan: \(60e^k-60e^{2k}=15\Rightarrow4(e^k)^2-4e^k+1=0\Rightarrow(2e^k-1)^2=0\Rightarrow e^k=\frac12\). Maka \(R+30=60\Rightarrow R=30\).`,
          raw`Suhu ruangan 30°C`),
        P("B6", raw`Tangki kubus rusuk 1 m penuh air (berat jenis \(10^4\) N/m³). Tulis integral kerja memompa seluruh air hingga 2 m di atas dasar tangki.`,
          raw`\(\Delta V=1\cdot1\cdot\Delta y\), jarak angkat \(2-y\).`, raw`Integral kerja.`,
          raw`\(\Delta W\approx10^4(2-y)\Delta y\), \(W=\int_0^110^4(2-y)dy\) (nilainya 15000 J).`,
          raw`\(W=\displaystyle\int_0^110^4(2-y)\,dy\)`)
      ]},
      { name: "Bagian C", items: [
        P("C1", raw`\(D\) di kuadran I dibatasi \(y=4-x^2\), sumbu-\(x\), sumbu-\(y\). (a) Sketsa. (b) Volume benda beralas \(D\) dengan penampang tegak lurus sumbu-\(x\) berbentuk persegi. (c) Tentukan \(b>0\) agar volume putar \(D\) terhadap \(x=b\) adalah \(32\pi\).`,
          raw`\(0\le x\le2\), \(0\le y\le4-x^2\).`, raw`Volume (b), nilai \(b\).`,
          raw`(a) Seperempat "kubah" parabola dari \((0,4)\) ke \((2,0)\).<br>(b) \(V=\int_0^2(4-x^2)^2dx=\int_0^2(16-8x^2+x^4)dx=32-\frac{64}3+\frac{32}5=\frac{256}{15}\).<br>(c) Kulit tabung, jari-jari \(b-x\) (dengan \(b\ge2\)): \(V=2\pi\int_0^2(b-x)(4-x^2)dx=2\pi\left(b\cdot\frac{16}3-4\right)=32\pi\Rightarrow\frac{16b}3=20\Rightarrow b=\frac{15}4\).`,
          raw`(b) \(\frac{256}{15}\); (c) \(b=\frac{15}4\)`),
        P("C2", raw`Tangki \(A\) berisi 1000 L larutan garam; tangki \(B\) kosong. Larutan 0,02 kg/L masuk ke \(A\) 10 L/mnt; dari \(A\) mengalir ke \(B\) 20 L/mnt; \(B\) tidak mengalir keluar. Setelah 20 menit, garam di \(A\) = 22,4 kg. (a) Volume \(A\). (b) PD untuk \(y\) (garam di \(A\)) dan syaratnya. (c) Selesaikan. (d) Garam di \(B\) saat volumenya 1000 L.`,
          raw`\(V_A(0)=1000\), \(y(20)=22{,}4\).`, raw`(a)–(d).`,
          raw`(a) \(V'=10-20=-10\Rightarrow V=1000-10t\).<br>(b) \(\frac{dy}{dt}=0{,}02\cdot10-\frac{y}{1000-10t}\cdot20=0{,}2-\frac{2y}{100-t}\), dengan \(y(20)=22{,}4\).<br>(c) \(y'+\frac2{100-t}y=0{,}2\). Faktor integrasi \(e^{\int\frac2{100-t}dt}=(100-t)^{-2}\): \(\big((100-t)^{-2}y\big)'=0{,}2(100-t)^{-2}\Rightarrow(100-t)^{-2}y=0{,}2(100-t)^{-1}+C\). Dari \(y(20)=22{,}4\): \(\frac{22{,}4}{6400}=\frac{0{,}2}{80}+C\Rightarrow C=\frac{22{,}4-16}{6400}=\frac1{1000}\). \[y=0{,}2(100-t)+\frac{(100-t)^2}{1000}.\](d) \(V_B=20t=1000\Rightarrow t=50\). \(\frac{dy_B}{dt}=\frac yV\cdot20=2\left[0{,}2+\frac{100-t}{1000}\right]=0{,}6-\frac t{500}\), \(y_B(0)=0\Rightarrow y_B=0{,}6t-\frac{t^2}{1000}\). \(y_B(50)=30-2{,}5=27{,}5\) kg.`,
          raw`(a) \(V=1000-10t\); (b) \(y'=0{,}2-\frac{2y}{100-t}\), \(y(20)=22{,}4\); (c) \(y=0{,}2(100-t)+\frac{(100-t)^2}{1000}\); (d) 27,5 kg`)
      ]}
    ]
  });
  R.push({
    id: "2024s2", title: "UAS 2024/2025 Sesi 2 (▲)", info: "Kamis, 9 Januari 2025.",
    parts: [
      { name: "Bagian A", items: [
        P("A1", raw`\(F(x)=\int_2^x\frac1{t^2+7}dt\). Tentukan \(F'(2)\).`,
          raw`TDK I.`, raw`\(F'(2)\).`,
          raw`\(F'(x)=\frac1{x^2+7}\), \(F'(2)=\frac1{11}\).`, raw`\(\frac1{11}\)`),
        P("A2", raw`\(f\) genap, \(\int_{-5}^5f=22\). Tentukan \(\int_0^5f\).`,
          raw`\(\int_{-5}^5f=2\int_0^5f\).`, raw`\(\int_0^5f\).`,
          raw`\(\int_0^5f=11\).`, raw`11`),
        P("A3", raw`\(\displaystyle\lim_{n\to\infty}\sum_{i=1}^n\frac\pi n\sin\!\left(\frac\pi ni\right)=\int_0^bf(x)dx\). Tentukan \(b\) dan \(f\).`,
          raw`\(a=0\), \(\Delta x=\frac\pi n\).`, raw`\(b,f\).`,
          raw`\(\frac{b-0}n=\frac\pi n\Rightarrow b=\pi\); \(x_i=\frac{\pi i}n\), \(f(x_i)=\sin x_i\).`,
          raw`\(b=\pi\), \(f(x)=\sin x\) (nilai limitnya 2)`),
        P("A4", raw`\(S\) di kuadran I dibatasi \(y=x^2\), \(y=6-x\), dan sumbu-\(y\), diputar terhadap \(x=-2\). Nyatakan volumenya sebagai integral.`,
          raw`Potong: \(x^2=6-x\Rightarrow x=2\).`, raw`Integral volume.`,
          raw`Kulit tabung, jari-jari \(x+2\), tinggi \(6-x-x^2\): \(V=2\pi\int_0^2(x+2)(6-x-x^2)dx=2\pi\int_0^2(-x^3-3x^2+4x+12)dx\ (=2\pi\cdot20=40\pi)\).`,
          raw`\(V=2\pi\displaystyle\int_0^2(-x^3-3x^2+4x+12)\,dx=40\pi\)`),
        P("A5", raw`\(f\) punya invers, \(f(1)=4\), \(f(4)=12\), \(f'(1)=4\), \(f'(4)=2\). Tentukan \((f^{-1})'(4)\).`,
          raw`\(f(1)=4\Rightarrow f^{-1}(4)=1\).`, raw`\((f^{-1})'(4)\).`,
          raw`\(\frac1{f'(1)}=\frac14\).`, raw`\(\frac14\)`,
          { jb: raw`Data \(f'(4)=2\) adalah pengecoh; yang dipakai \(f'(x_0)\) dengan \(f(x_0)=4\), yaitu \(x_0=1\).` }),
        P("A6", raw`Jika \(f(x)=e^{3x}\), tentukan \(f'(0)\).`,
          raw`\(f'=3e^{3x}\).`, raw`\(f'(0)\).`, raw`\(f'(0)=3\).`, raw`3`),
        P("A7", raw`Hitung \(\int_1^22^x\ln2\,dx\).`,
          raw`\(\frac{d}{dx}2^x=2^x\ln2\).`, raw`Nilai integral.`,
          raw`\(2^x\Big|_1^2=4-2=2\).`, raw`2`),
        P("A8", raw`Hitung \(\cos^{-1}\!\left(\sin\frac\pi6\right)\).`,
          raw`\(\sin\frac\pi6=\frac12\).`, raw`Nilai.`,
          raw`\(\cos^{-1}\frac12=\frac\pi3\).`, raw`\(\frac\pi3\)`)
      ]},
      { name: "Bagian B", items: [
        P("B1", raw`Grafik \(f\): di bawah sumbu-\(x\) pada \((0,2)\) dan di atas pada \((2,3)\). Diketahui \(\int_0^2f=-1\) dan \(\int_0^3f=-\frac14\). Tentukan luas daerah arsiran (antara kurva dan sumbu-\(x\) pada \([0,3]\)).`,
          raw`Dua nilai integral.`, raw`Luas.`,
          raw`\(\int_2^3f=-\frac14-(-1)=\frac34\). Luas \(=-\int_0^2f+\int_2^3f=1+\frac34=\frac74\).`,
          raw`Luasnya \(\frac74\)`),
        P("B2", raw`Hitung \(\int_0^{\pi/2}(3x^2+\cos x)dx\).`,
          raw`Antiturunan \(x^3+\sin x\).`, raw`Nilai.`,
          raw`\(\left(\frac\pi2\right)^3+1-0=\frac{\pi^3}8+1\).`, raw`\(\frac{\pi^3}8+1\)`),
        P("B3", raw`Hampiran trapesium \(\int_1^5\frac1xdx\) dengan \(n=4\).`,
          raw`\(h=1\).`, raw`\(T_4\).`,
          raw`\(\frac12\left[1+2\cdot\frac12+2\cdot\frac13+2\cdot\frac14+\frac15\right]=1+\frac13+\frac14+\frac1{10}=\frac{101}{60}\).`,
          raw`\(T_4=\frac{101}{60}\approx1{,}683\)`),
        P("B4", raw`Daerah dibatasi \(y=\sqrt x\), \(x=4\), sumbu-\(x\) diputar terhadap \(y=-1\). Nyatakan volumenya sebagai integral.`,
          raw`Cincin: \(R=\sqrt x+1\), \(r=1\).`, raw`Integral volume.`,
          raw`\(\Delta V\approx\pi[(\sqrt x+1)^2-1]\Delta x=\pi(x+2\sqrt x)\Delta x\). \(V=\int_0^4\pi(x+2\sqrt x)dx\ (=\frac{56\pi}3)\).`,
          raw`\(V=\displaystyle\int_0^4\pi(x+2\sqrt x)\,dx\)`),
        P("B5", raw`Tentukan \(\int\frac{x}{2x^2+1}dx\).`,
          raw`\(u=2x^2+1\), \(du=4x\,dx\).`, raw`Antiturunan.`,
          raw`\(\frac14\int\frac{du}u=\frac14\ln|u|+C\).`, raw`\(\frac14\ln(2x^2+1)+C\)`),
        P("B6", raw`Populasi bakteri \(y=Ce^{kt}\): setelah 2 jam 10 ribu, setelah 5 jam 80 ribu. Tentukan populasi awal.`,
          raw`\(y(2)=10\), \(y(5)=80\) (ribu).`, raw`\(y(0)=C\).`,
          raw`\(e^{3k}=8\Rightarrow e^k=2\); \(C\cdot4=10\Rightarrow C=2{,}5\) ribu.`,
          raw`Populasi awal 2.500`)
      ]},
      { name: "Bagian C", items: [
        P("C1", raw`PD \((2x+1)\frac{dy}{dx}+y=\sqrt{2x+1}\cos x\), \(x\ge0\). (a) Tulis dalam bentuk \(y'+P(x)y=Q(x)\). (b) Faktor integrasi. (c) Solusi umum. (d) Solusi khusus dengan \(y(0)=5\).`,
          raw`PD linear orde satu.`, raw`(a)–(d).`,
          raw`(a) \(y'+\frac1{2x+1}y=\frac{\cos x}{\sqrt{2x+1}}\).<br>(b) \(e^{\int\frac{dx}{2x+1}}=e^{\frac12\ln(2x+1)}=\sqrt{2x+1}\).<br>(c) \(\frac{d}{dx}\left(\sqrt{2x+1}\,y\right)=\cos x\Rightarrow\sqrt{2x+1}\,y=\sin x+C\Rightarrow y=\frac{\sin x+C}{\sqrt{2x+1}}\).<br>(d) \(y(0)=5\Rightarrow C=5\).`,
          raw`Solusi khusus \(y=\dfrac{\sin x+5}{\sqrt{2x+1}}\)`),
        P("C2", raw`Tangki kerucut terpancung: jari-jari atas 2 m, dasar 1 m, tinggi 2 m; berisi air setinggi 1 m dari dasar (berat jenis \(10^4\) N/m³). (a) Taksir \(\Delta V\) pada ketinggian \(y\). (b) Integral volume air. (c) Jika kerja memompa seluruh air ke ketinggian \(b\) m dari dasar adalah \(87\times5^4\pi\) J, tentukan \(b\).`,
          raw`Jari-jari naik linear dari 1 (\(y=0\)) ke 2 (\(y=2\)): \(r(y)=1+\frac y2=\frac{2+y}2\).`, raw`\(\Delta V,V,b\).`,
          raw`(a) \(\Delta V\approx\pi\frac{(2+y)^2}4\Delta y=\frac\pi4(y^2+4y+4)\Delta y\).<br>(b) \(V=\int_0^1\frac\pi4(y^2+4y+4)dy\ (=\frac{19\pi}{12})\).<br>(c) \(W=10^4\cdot\frac\pi4\int_0^1(y^2+4y+4)(b-y)dy\). Hitung \(\int_0^1(y+2)^2(b-y)dy=b\cdot\frac{19}3-\int_0^1(y^3+4y^2+4y)dy=\frac{19b}3-\left(\frac14+\frac43+2\right)=\frac{19b}3-\frac{43}{12}\). Karena \(10^4\frac\pi4=2500\pi=4\cdot5^4\pi\): \[4\cdot5^4\pi\left(\frac{19b}3-\frac{43}{12}\right)=87\cdot5^4\pi\Rightarrow\frac{76b-43}3=87\Rightarrow76b=304\Rightarrow b=4.\]`,
          raw`(a) \(\frac\pi4(y+2)^2\Delta y\); (b) \(\int_0^1\frac\pi4(y^2+4y+4)dy\); (c) \(b=4\) m`)
      ]}
    ]
  });
})(window.ARSIP);
