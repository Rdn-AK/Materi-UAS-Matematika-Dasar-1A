/* Prediksi Soal UAS MA1101 2027 */
(function () {
  const raw = String.raw;
  const P = (n, q, d, t, j, a, x) => Object.assign({ n, q, d, t, j, a }, x || {});

  window.TREN = [
    ["TDK I (turunan integral dengan batas fungsi)", "Hampir setiap tahun", raw`\(\frac{d}{dx}\int_a^{u(x)}f\), aturan rantai, selang naik`, 5],
    ["Antiturunan & masalah nilai awal", "Sering", raw`Cari \(f\) dari \(f'\) dan \(f(a)\)`, 4],
    ["Substitusi integral tentu", "Setiap tahun", raw`\(u=x^2+c\), \(u=\cos x\), \(u=e^x\)`, 5],
    ["Sifat ganjil/genap/periodik", "2023–2025, mockup", "Integral simetris, periode", 4],
    ["Luas bertanda dari grafik", "Hampir setiap tahun", "Segitiga, trapesium, setengah lingkaran", 4],
    ["Jumlah Riemann, trapesium, galat", "Setiap tahun sejak 2022", raw`Tabel data, batas galat, cari \(n\)`, 5],
    ["Turunan fungsi invers", "2023–2025", raw`\((f^{-1})'(b)=1/f'(a)\)`, 5],
    ["ln, eksponen, hiperbolik, invers trig", "Setiap tahun", raw`\(\cosh(\ln a)\), \(\tan(\sin^{-1}r)\), turunan logaritmik`, 5],
    ["Luas daerah & volume benda putar", "Setiap tahun", "Cincin, kulit tabung, sumbu putar bergeser, penampang diketahui", 5],
    ["Kerja (pompa, pegas, kabel)", "2016–2025", "Tangki tabung/kubus/kerucut/palung", 4],
    ["PD linear orde 1 & terpisahkan", "2023–2025", "Faktor integrasi, solusi khusus", 5],
    ["Model: pertumbuhan, pendinginan, campuran", "Setiap tahun", "Waktu paruh, Newton, tangki larutan", 4]
  ];

  window.PREDIKSI = [
    { id: "paket1", title: "Paket Prediksi 1", info: "Durasi 120 menit. Tutup buku, tanpa kalkulator. Bagian A: 9 soal (nilai 3). Bagian B: 2 soal (nilai 8).",
      parts: [
        { name: "Bagian A", items: [
          P("A1", raw`[CPMK 2] Cari fungsi \(y=f(x)\) yang memenuhi \(\frac{dy}{dx}=6x^{1/2}-4x^{-3}\) dan \(f(1)=2\).`,
            raw`\(f'(x)=6x^{1/2}-4x^{-3}\), \(f(1)=2\).`, raw`\(f(x)\).`,
            raw`Integralkan suku demi suku dengan \(\int x^rdx=\frac{x^{r+1}}{r+1}+C\): \[f(x)=6\cdot\frac{x^{3/2}}{3/2}-4\cdot\frac{x^{-2}}{-2}+C=4x^{3/2}+\frac2{x^2}+C.\] Syarat awal: \(f(1)=4+2+C=2\Rightarrow C=-4\).`,
            raw`\(f(x)=4x^{3/2}+\dfrac2{x^2}-4\)`),
          P("A2", raw`[CPMK 2] Diberikan \(F(x)=\int_x^{x^3}\sqrt{1+t^2}\,dt\). Tentukan \(F'(x)\) dan \(F'(1)\).`,
            raw`Batas atas \(u(x)=x^3\), batas bawah \(v(x)=x\); integran kontinu.`, raw`\(F'(x)\), \(F'(1)\).`,
            raw`Dengan TDK I dan aturan rantai, \(F'(x)=f(u)u'-f(v)v'\): \[F'(x)=\sqrt{1+x^6}\cdot3x^2-\sqrt{1+x^2}\cdot1.\] \(F'(1)=3\sqrt2-\sqrt2=2\sqrt2\).`,
            raw`\(F'(x)=3x^2\sqrt{1+x^6}-\sqrt{1+x^2}\) dan \(F'(1)=2\sqrt2\)`),
          P("A3", raw`[CPMK 2] Misalkan \(f(x)=\ln\big(x^2+g(x)\big)\) dengan \(g(1)=2\) dan \(g'(1)=4\). Tentukan \(f'(1)\).`,
            raw`\((\ln u)'=\frac{u'}u\) dengan \(u=x^2+g(x)\).`, raw`\(f'(1)\).`,
            raw`\(f'(x)=\frac{2x+g'(x)}{x^2+g(x)}\), sehingga \(f'(1)=\frac{2+4}{1+2}=2\).`,
            raw`\(f'(1)=2\)`),
          P("A4", raw`[CPMK 2] Hitung \(\displaystyle\int_0^{\pi/3}\frac{\sin x}{\cos^2x}\,dx\).`,
            raw`Substitusi \(u=\cos x\), \(du=-\sin x\,dx\); batas \(x=0\to u=1\), \(x=\frac\pi3\to u=\frac12\).`, raw`Nilai integral.`,
            raw`\[\int_0^{\pi/3}\frac{\sin x}{\cos^2x}dx=\int_1^{1/2}\frac{-du}{u^2}=\int_{1/2}^1u^{-2}du=\left[-\frac1u\right]_{1/2}^1=-1+2=1.\] (Cara lain: integran \(=\sec x\tan x\), antiturunannya \(\sec x\); \(\sec\frac\pi3-\sec0=2-1=1\).)`,
            raw`Nilainya 1`),
          P("A5", raw`[CPMK 2] \(f\) fungsi ganjil dan \(g\) fungsi genap dengan \(\int_0^3f(x)dx=4\) dan \(\int_0^3g(x)dx=7\). Hitung \(\int_{-3}^3\big(x^2f(x)+3g(x)-2\big)dx\).`,
            raw`\(h(x)=x^2f(x)\) ganjil karena \(h(-x)=x^2f(-x)=-h(x)\); \(g\) genap.`, raw`Nilai integral.`,
            raw`\(\int_{-3}^3x^2f(x)dx=0\) (fungsi ganjil, selang simetris). \(\int_{-3}^33g=3\cdot2\cdot7=42\). \(\int_{-3}^3(-2)dx=-12\). Total \(0+42-12=30\).`,
            raw`Nilainya 30`,
            { jb: raw`Nilai \(\int_0^3f=4\) tidak dipakai, karena yang diintegralkan adalah \(x^2f(x)\), bukan \(f(x)\).` }),
          P("A6", raw`[CPMK 2] Hitung \(\displaystyle\int_0^1\left(3^x+\frac1{1+x^2}\right)dx\).`,
            raw`\(\int3^xdx=\frac{3^x}{\ln3}\), \(\int\frac{dx}{1+x^2}=\tan^{-1}x\).`, raw`Nilai integral.`,
            raw`\(\left[\frac{3^x}{\ln3}+\tan^{-1}x\right]_0^1=\frac{3-1}{\ln3}+\frac\pi4-0=\frac2{\ln3}+\frac\pi4\).`,
            raw`Nilainya \(\dfrac2{\ln3}+\dfrac\pi4\)`),
          P("A7", raw`[CPMK 2] Hitung \(\sec\!\left(\sin^{-1}\frac5{13}\right)\).`,
            raw`\(\theta=\sin^{-1}\frac5{13}\in(0,\frac\pi2)\), jadi \(\cos\theta>0\).`, raw`\(\sec\theta\).`,
            raw`Segitiga siku-siku dengan sisi depan 5 dan miring 13 memiliki sisi samping \(\sqrt{169-25}=12\). Jadi \(\cos\theta=\frac{12}{13}\) dan \(\sec\theta=\frac{13}{12}\).`,
            raw`\(\sec\left(\sin^{-1}\frac5{13}\right)=\frac{13}{12}\)`),
          P("A8", raw`[CPMK 3] Nilai \(\int_1^3\frac1x\,dx\) dihampiri dengan Metode Riemann Tengah. Jika galatnya \(E_n=\frac{(b-a)^3}{24n^2}f''(c)\), \(c\in[a,b]\), tentukan \(n\) terkecil yang menjamin \(|E_n|\le0{,}001\).`,
            raw`\(f(x)=\frac1x\), \(a=1\), \(b=3\), \(f''(x)=\frac2{x^3}\).`, raw`\(n\) minimum.`,
            raw`\(f''\) turun dan positif pada \([1,3]\), sehingga \(|f''(c)|\le f''(1)=2\). Maka \[|E_n|\le\frac{2^3}{24n^2}\cdot2=\frac2{3n^2}.\] Syarat \(\frac2{3n^2}\le0{,}001\iff n^2\ge666{,}7\). Karena \(25^2=625<666{,}7\) dan \(26^2=676\ge666{,}7\), diperoleh \(n\ge26\).`,
            raw`\(n\) terkecil adalah 26`),
          P("A9", raw`[CPMK 3] Tentukan \(a>0\) agar luas daerah yang dibatasi \(y=x^2\) dan \(y=ax\) sama dengan 36.`,
            raw`Titik potong \(x^2=ax\Rightarrow x=0\) atau \(x=a\); pada \((0,a)\) berlaku \(ax\ge x^2\).`, raw`\(a\).`,
            raw`\[L=\int_0^a(ax-x^2)dx=\frac{a^3}2-\frac{a^3}3=\frac{a^3}6=36\Rightarrow a^3=216\Rightarrow a=6.\]`,
            raw`\(a=6\)`)
        ]},
        { name: "Bagian B", items: [
          P("B1", raw`Diberikan PD \(\dfrac{dy}{dx}+2xy=4xe^{-x^2}\).<br>a. [CPMK 3, nilai 4] Tentukan solusi umumnya.<br>b. [CPMK 3, nilai 2] Tentukan solusi khusus yang memenuhi \(y(0)=3\).<br>c. [CPMK 3, nilai 2] Untuk solusi khusus tersebut, tentukan nilai maksimum global \(y\) pada \(\mathbb R\) dan \(\lim_{x\to\infty}y(x)\).`,
            raw`PD linear orde satu \(y'+P(x)y=Q(x)\) dengan \(P(x)=2x\) dan \(Q(x)=4xe^{-x^2}\); \(y(0)=3\).`, raw`(a) solusi umum, (b) solusi khusus, (c) maksimum global dan limit di tak hingga.`,
            raw`(a) Faktor integrasi \(\mu(x)=e^{\int2x\,dx}=e^{x^2}\). Kalikan kedua ruas: \[e^{x^2}y'+2xe^{x^2}y=4x\iff\frac{d}{dx}\left(e^{x^2}y\right)=4x.\] Integralkan: \(e^{x^2}y=2x^2+C\), sehingga \(y=(2x^2+C)e^{-x^2}\).<br>(b) \(y(0)=C=3\), jadi \(y=(2x^2+3)e^{-x^2}\).<br>(c) \(y'=4xe^{-x^2}+(2x^2+3)(-2x)e^{-x^2}=-2x(2x^2+1)e^{-x^2}\). Karena \(2x^2+1>0\) dan \(e^{-x^2}>0\), tanda \(y'\) sama dengan tanda \(-x\): \(y\) naik pada \((-\infty,0]\) dan turun pada \([0,\infty)\). Jadi maksimum global di \(x=0\) dengan nilai \(y(0)=3\).<br>\(\lim_{x\to\infty}\frac{2x^2+3}{e^{x^2}}=0\), karena eksponensial tumbuh jauh lebih cepat daripada polinom (atau dengan L'Hôpital: \(\lim\frac{4x}{2xe^{x^2}}=\lim\frac2{e^{x^2}}=0\)).`,
            raw`(a) \(y=(2x^2+C)e^{-x^2}\); (b) \(y=(2x^2+3)e^{-x^2}\); (c) maksimum global 3 (di \(x=0\)) dan \(\lim_{x\to\infty}y=0\)`),
          P("B2", raw`Sebuah mangkuk berbentuk setengah bola berjari-jari 2 m (bagian lengkung di bawah) terisi penuh air dengan berat jenis \(10^4\) N/m³. Air dipompa keluar melalui pipa hingga ketinggian 1 m di atas bibir mangkuk.<br>a. [CPMK 1, nilai 2] Dengan \(y\) = ketinggian dari dasar mangkuk, nyatakan jari-jari permukaan air pada ketinggian \(y\) dan taksiran volume irisan \(\Delta V\).<br>b. [CPMK 2, nilai 2] Hitung volume air dalam mangkuk dengan integral.<br>c. [CPMK 4, nilai 4] Hitung kerja yang diperlukan untuk memompa seluruh air.`,
            raw`Ambil dasar mangkuk di \(y=0\) dan bibir di \(y=2\). Pusat bola di ketinggian 2, jadi penampang tegak mangkuk adalah busur \(x^2+(y-2)^2=4\), \(0\le y\le2\). Tujuan pemompaan berada di ketinggian \(2+1=3\) m.`, raw`\(r(y)\) dan \(\Delta V\); \(V\); \(W\).`,
            raw`(a) Pada ketinggian \(y\): \(r^2=4-(y-2)^2=4y-y^2\), sehingga \(r(y)=\sqrt{4y-y^2}\). Irisan mendatar berupa cakram tipis: \(\Delta V\approx\pi(4y-y^2)\Delta y\).<br>(b) \(V=\pi\int_0^2(4y-y^2)dy=\pi\left[2y^2-\frac{y^3}3\right]_0^2=\pi\left(8-\frac83\right)=\frac{16\pi}3\) m³. (Cek: setengah bola \(\frac23\pi(2)^3=\frac{16\pi}3\ \checkmark\).)<br>(c) Irisan pada ketinggian \(y\) beratnya \(\Delta F=10^4\pi(4y-y^2)\Delta y\) dan harus diangkat sejauh \(3-y\), jadi \(\Delta W\approx10^4\pi(4y-y^2)(3-y)\Delta y\). \[W=10^4\pi\int_0^2(12y-7y^2+y^3)\,dy=10^4\pi\left[6y^2-\frac{7y^3}3+\frac{y^4}4\right]_0^2=10^4\pi\left(24-\frac{56}3+4\right)=\frac{28}3\cdot10^4\pi.\]`,
            raw`(a) \(r=\sqrt{4y-y^2}\), \(\Delta V\approx\pi(4y-y^2)\Delta y\); (b) \(V=\frac{16\pi}3\) m³; (c) \(W=\frac{280\,000\pi}3\approx2{,}93\times10^5\) J`)
        ]}
      ]},
    { id: "paket2", title: "Paket Prediksi 2", info: "Durasi 120 menit. Tutup buku, tanpa kalkulator. Bagian A: 9 soal (nilai 3). Bagian B: 2 soal (nilai 8).",
      parts: [
        { name: "Bagian A", items: [
          P("A1", raw`[CPMK 2] Tentukan \(\displaystyle\int\frac{x^3-2\sqrt x+1}{x}\,dx\) untuk \(x>0\).`,
            raw`Integran dapat dipecah: \(\frac{x^3-2\sqrt x+1}x=x^2-2x^{-1/2}+\frac1x\).`, raw`Antiturunan.`,
            raw`\(\int x^2dx=\frac{x^3}3\); \(\int-2x^{-1/2}dx=-2\cdot\frac{x^{1/2}}{1/2}=-4\sqrt x\); \(\int\frac1xdx=\ln x\) (karena \(x>0\)).`,
            raw`\(\dfrac{x^3}3-4\sqrt x+\ln x+C\)`),
          P("A2", raw`[CPMK 3] Grafik \(y=f(x)\) pada \([0,8]\) terdiri atas: garis lurus dari \((0,2)\) ke \((2,0)\); setengah lingkaran berpusat di \((4,0)\) berjari-jari 2 yang berada <b>di bawah</b> sumbu-\(x\) pada \([2,6]\); dan garis lurus dari \((6,0)\) ke \((8,2)\). Hitung (a) \(\int_0^8f(x)dx\) dan (b) \(\int_0^8|f(x)|dx\).`,
            raw`Integral tentu = luas bertanda (di atas sumbu positif, di bawah sumbu negatif).`, raw`(a) \(\int_0^8f\), (b) \(\int_0^8|f|\).`,
            raw`<table class="tbl"><tr><th>Selang</th><th>Bangun</th><th>Luas</th><th>Tanda</th></tr><tr><td>\([0,2]\)</td><td>Segitiga alas 2, tinggi 2</td><td>2</td><td>\(+\)</td></tr><tr><td>\([2,6]\)</td><td>Setengah lingkaran \(r=2\)</td><td>\(\frac12\pi(2)^2=2\pi\)</td><td>\(-\)</td></tr><tr><td>\([6,8]\)</td><td>Segitiga alas 2, tinggi 2</td><td>2</td><td>\(+\)</td></tr></table>(a) \(\int_0^8f=2-2\pi+2=4-2\pi\). (b) \(\int_0^8|f|=2+2\pi+2=4+2\pi\).`,
            raw`(a) \(4-2\pi\); (b) \(4+2\pi\)`),
          P("A3", raw`[CPMK 2] Gunakan turunan logaritmik untuk menentukan \(y'(e)\) jika \(y=x^{\ln x}\), \(x>0\).`,
            raw`\(\ln y=\ln x\cdot\ln x=(\ln x)^2\).`, raw`\(y'(e)\).`,
            raw`Turunkan kedua ruas: \(\frac{y'}y=2\ln x\cdot\frac1x\), jadi \(y'=x^{\ln x}\cdot\frac{2\ln x}x\). Di \(x=e\): \(y(e)=e^1=e\) dan \(y'(e)=e\cdot\frac2e=2\).`,
            raw`\(y'(e)=2\)`),
          P("A4", raw`[CPMK 2] Hitung \(\displaystyle\int_0^{\ln2}\frac{e^x}{1+e^x}\,dx\).`,
            raw`\(u=1+e^x\), \(du=e^xdx\); batas \(u=2\) sampai \(u=3\).`, raw`Nilai integral.`,
            raw`\(\int_2^3\frac{du}u=\ln3-\ln2=\ln\frac32\).`,
            raw`Nilainya \(\ln\frac32\)`),
          P("A5", raw`[CPMK 2] \(f\) kontinu dan periodik dengan periode 3, serta \(\int_0^3f(x)dx=4\). Hitung (a) \(\int_0^{12}f(x)dx\) dan (b) \(\int_2^{11}f(x)dx\).`,
            raw`Integral pada sembarang selang sepanjang satu periode bernilai sama, yaitu 4.`, raw`Dua integral.`,
            raw`(a) Panjang \([0,12]\) adalah 12, yaitu 4 periode: \(4\cdot4=16\). (b) Panjang \([2,11]\) adalah 9, yaitu tepat 3 periode (titik awal boleh di mana saja): \(3\cdot4=12\).`,
            raw`(a) 16; (b) 12`),
          P("A6", raw`[CPMK 3] Diketahui \(f(x)=x^3+3x+1\) memiliki invers. Tentukan \((f^{-1})'(5)\).`,
            raw`\(f'(x)=3x^2+3>0\) (monoton naik, jadi invers ada).`, raw`\((f^{-1})'(5)\).`,
            raw`Cari \(x_0\) dengan \(f(x_0)=5\): \(x^3+3x-4=0\), dan \(x_0=1\) memenuhi (\(1+3+1=5\)). Maka \((f^{-1})'(5)=\frac1{f'(1)}=\frac16\).`,
            raw`\((f^{-1})'(5)=\frac16\)`),
          P("A7", raw`[CPMK 2] Jika \(\sinh x=\frac34\), tentukan \(\cosh x\) dan nilai \(x\) dalam bentuk logaritma.`,
            raw`\(\cosh^2x-\sinh^2x=1\), \(\cosh x>0\); \(e^x=\cosh x+\sinh x\).`, raw`\(\cosh x\), \(x\).`,
            raw`\(\cosh x=\sqrt{1+\frac9{16}}=\frac54\). Lalu \(e^x=\frac54+\frac34=2\), sehingga \(x=\ln2\). (Cek: \(\sinh(\ln2)=\frac{2-\frac12}2=\frac34\ \checkmark\).)`,
            raw`\(\cosh x=\frac54\) dan \(x=\ln2\)`),
          P("A8", raw`[CPMK 3] Data \(f\): \(x=0,1,2,3,4\) dengan \(f(x)=3,5,6,4,2\). Hampiri \(\int_0^4f(x)dx\) dengan Metode Trapesium \(n=4\).`,
            raw`\(\Delta x=1\).`, raw`\(T_4\).`,
            raw`\(T_4=\frac{\Delta x}2[f_0+2(f_1+f_2+f_3)+f_4]=\frac12[3+2(5+6+4)+2]=\frac12(35)=17{,}5\).`,
            raw`\(T_4=17{,}5\)`),
          P("A9", raw`[CPMK 3] Alas sebuah benda pejal adalah daerah yang dibatasi \(y=x^2\) dan \(y=4\). Setiap penampang yang tegak lurus sumbu-\(y\) berbentuk persegi. Hitung volume benda tersebut.`,
            raw`Pada ketinggian \(y\) (\(0\le y\le4\)), lebar alas adalah \(\sqrt y-(-\sqrt y)=2\sqrt y\), yang menjadi sisi persegi.`, raw`\(V\).`,
            raw`Luas penampang \(A(y)=(2\sqrt y)^2=4y\). \(V=\int_0^44y\,dy=2y^2\Big|_0^4=32\).`,
            raw`\(V=32\) satuan volume`)
        ]},
        { name: "Bagian B", items: [
          P("B1", raw`Misalkan \(R\) daerah yang dibatasi parabola \(y=x^2-2x\) dan garis \(y=x\).<br>a. [CPMK 3, nilai 2] Sketsa \(R\) dan tentukan titik potongnya.<br>b. [CPMK 3, nilai 2] Hitung luas \(R\).<br>c. [CPMK 3, nilai 2] Hitung volume benda putar jika \(R\) diputar mengelilingi sumbu-\(y\).<br>d. [CPMK 3, nilai 2] Hitung volume benda putar jika \(R\) diputar mengelilingi garis \(x=-1\).`,
            raw`Parabola \(y=x^2-2x=x(x-2)\) terbuka ke atas, memotong sumbu-\(x\) di 0 dan 2, puncaknya \((1,-1)\).`, raw`(a)–(d).`,
            raw`(a) \(x^2-2x=x\iff x^2-3x=0\iff x=0\) atau \(x=3\). Titik potong \((0,0)\) dan \((3,3)\). Pada \(0\lt x<3\) garis berada di atas parabola (contoh \(x=1\): \(1>-1\)). Daerah \(R\) terletak di antara garis (atas) dan parabola (bawah), sebagian di bawah sumbu-\(x\) pada \(0\lt x<2\).<br>(b) Tinggi irisan tegak: \(h(x)=x-(x^2-2x)=3x-x^2\). \[L=\int_0^3(3x-x^2)dx=\frac{27}2-9=\frac92.\](c) Kulit tabung, jari-jari \(x\) (\(x\ge0\)), tinggi \(3x-x^2\): \[V=2\pi\int_0^3x(3x-x^2)dx=2\pi\left[x^3-\frac{x^4}4\right]_0^3=2\pi\left(27-\frac{81}4\right)=\frac{27\pi}2.\](d) Jari-jari kulit menjadi \(x-(-1)=x+1\): \[V=2\pi\int_0^3(x+1)(3x-x^2)dx=2\pi\int_0^3(-x^3+2x^2+3x)dx=2\pi\left(-\frac{81}4+18+\frac{27}2\right)=2\pi\cdot\frac{45}4=\frac{45\pi}2.\] (Cek: \(V_d=V_c+2\pi\cdot1\cdot L=\frac{27\pi}2+9\pi=\frac{45\pi}2\ \checkmark\).)`,
            raw`(a) \((0,0)\) dan \((3,3)\); (b) \(\frac92\); (c) \(\frac{27\pi}2\); (d) \(\frac{45\pi}2\)`,
            { graph: "paket2b1" }),
          P("B2", raw`Secangkir kopi bersuhu 90°C diletakkan di ruangan bersuhu tetap 25°C. Menurut Hukum Pendinginan Newton, laju perubahan suhu sebanding dengan selisih suhu kopi dan ruangan. Setelah 10 menit, suhu kopi menjadi 60°C.<br>a. [CPMK 1, nilai 2] Tuliskan PD untuk suhu \(T(t)\) beserta syarat awalnya.<br>b. [CPMK 2, nilai 3] Selesaikan PD tersebut dan tentukan konstanta pembandingnya.<br>c. [CPMK 4, nilai 2] Kapan suhu kopi mencapai 40°C?<br>d. [CPMK 4, nilai 1] Tentukan \(\lim_{t\to\infty}T(t)\) dan tafsirkan.`,
            raw`\(\frac{dT}{dt}=k(T-25)\), \(T(0)=90\), \(T(10)=60\).`, raw`(a)–(d).`,
            raw`(a) \(\frac{dT}{dt}=k(T-25)\) dengan \(T(0)=90\) (\(k<0\) karena kopi mendingin).<br>(b) Pisah peubah: \(\int\frac{dT}{T-25}=\int k\,dt\Rightarrow\ln|T-25|=kt+C_1\Rightarrow T-25=Ae^{kt}\). Dari \(T(0)=90\): \(A=65\), jadi \(T(t)=25+65e^{kt}\). Dari \(T(10)=60\): \(65e^{10k}=35\Rightarrow e^{10k}=\frac7{13}\Rightarrow k=\frac1{10}\ln\frac7{13}\approx-0{,}0619\) per menit.<br>(c) \(25+65e^{kt}=40\Rightarrow e^{kt}=\frac{15}{65}=\frac3{13}\), sehingga \[t=\frac{\ln(3/13)}k=\frac{10\ln(13/3)}{\ln(13/7)}\approx\frac{10(1{,}466)}{0{,}619}\approx23{,}7\text{ menit}.\](d) Karena \(k<0\), \(e^{kt}\to0\), jadi \(\lim_{t\to\infty}T(t)=25\): dalam jangka panjang suhu kopi mendekati suhu ruangan dan tidak pernah turun di bawahnya.`,
            raw`\(T(t)=25+65\left(\frac7{13}\right)^{t/10}\); suhu 40°C tercapai setelah \(t=\frac{10\ln(13/3)}{\ln(13/7)}\approx23{,}7\) menit; \(\lim_{t\to\infty}T=25\)°C`,
            { graph: "kopi" })
        ]}
      ]}
  ];

  window.STRATEGI = {
    waktu: raw`<b>Pembagian waktu (120 menit):</b> Bagian A ±45 menit (±5 menit per soal), Bagian B ±60 menit (±30 menit per soal), sisanya ±15 menit untuk memeriksa ulang.`,
    cek: [
      raw`TDK I dengan batas atas dan bawah berupa fungsi, termasuk aturan rantai.`,
      raw`Substitusi: jangan lupa mengganti batas integral.`,
      raw`Integral fungsi ganjil/genap/periodik; awas jebakan seperti \(x^2f(x)\) dengan \(f\) ganjil.`,
      raw`Luas bertanda dari grafik (segitiga, trapesium, seperempat/setengah lingkaran).`,
      raw`Riemann kiri/kanan/tengah, trapesium, dan cara mencari batas \(|f''|\) untuk galat.`,
      raw`\((f^{-1})'(b)=\frac1{f'(a)}\): cari dulu \(a\) dengan \(f(a)=b\) (sering ada data pengecoh).`,
      raw`Nilai khusus \(\cosh(\ln a)\), \(\sinh(\ln a)\), dan komposisi trigonometri dengan invers trigonometri (gunakan segitiga).`,
      raw`Volume: tentukan dulu jari-jari terhadap <b>sumbu putar yang bergeser</b> (\(x=a\) atau \(y=b\)).`,
      raw`Kerja pompa: tentukan luas irisan \(A(y)\) dan jarak angkat ke titik tujuan, bukan ke bibir tangki.`,
      raw`PD linear: bentuk baku \(y'+Py=Q\), faktor integrasi \(e^{\int P}\), lalu gunakan syarat awal.`,
      raw`Model pertumbuhan, pendinginan, dan campuran: tulis PD dulu, baru selesaikan.`
    ],
    kesalahan: raw`<b>Kesalahan umum yang ditemukan di kunci jawaban tahun-tahun lalu:</b> salah tanda saat membalik batas integral (\(\int_5^3f=-\int_3^5f\)), salah menurunkan \(\ln(ax+b)\) (lupa faktor \(a\)), dan salah satuan volume. Periksa kembali langkah-langkah ini.`
  };
})();
