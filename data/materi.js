/* Rangkuman Materi UAS MA1101 — 18 bab + tabel ringkas */
(function () {
  const raw = String.raw;
  const R = (html) => ({ t: "rumus", html });
  const A = (html) => ({ t: "asal", html });
  const C = (html) => ({ t: "contoh", html });
  const S = (html) => ({ t: "salah", html });
  const T = (html) => ({ t: "p", html });

  window.MATERI = [
    { id: "turunan", no: 1, icon: "📈", title: "Aplikasi Turunan", sub: "Monoton, cekung, ekstrem, optimasi",
      intro: raw`Bab ini termasuk materi UTS, tetapi muncul di UAS (2013 UTS2, 2023 Sesi 2 B1 & C1, 2023 Sesi 1 A1 & C2, Mockup 2023 no. 1) dan dibutuhkan untuk analisis fungsi yang didefinisikan sebagai integral.`,
      sections: [
        { h: "1.1 Kemonotonan", b: [
          R(raw`<b>Uji turunan pertama untuk kemonotonan.</b> Jika \(f'(x)>0\) pada selang \(I\), maka \(f\) <b>naik</b> pada \(I\); jika \(f'(x)<0\) pada \(I\), maka \(f\) <b>turun</b> pada \(I\).`),
          A(raw`Ambil \(x_1\lt x_2\) di \(I\). Menurut Teorema Nilai Rata-rata (turunan), ada \(c\in(x_1,x_2)\) dengan \(f(x_2)-f(x_1)=f'(c)(x_2-x_1)\). Jika \(f'(c)>0\) dan \(x_2-x_1>0\), maka \(f(x_2)>f(x_1)\), sehingga \(f\) naik. Kasus turun analog.`) ]},
        { h: "1.2 Kecekungan dan titik belok", b: [
          R(raw`<b>Uji turunan kedua.</b> \(f''>0\) pada \(I\Rightarrow f\) cekung ke atas; \(f''<0\Rightarrow\) cekung ke bawah. <b>Titik belok</b> = titik pada grafik tempat kecekungan berubah (kandidat: \(f''=0\) atau \(f''\) tidak ada).`),
          A(raw`\(f''>0\) berarti \(f'\) naik, yaitu kemiringan garis singgung makin besar dari kiri ke kanan, sehingga grafik "melengkung ke atas".`) ]},
        { h: "1.3 Nilai ekstrem", b: [
          R(raw`<b>Titik kritis</b>: titik ujung selang, titik stasioner (\(f'=0\)), titik singular (\(f'\) tidak ada).<br><b>Ekstrem global pada \([a,b]\)</b> (\(f\) kontinu): hitung \(f\) di semua titik kritis, lalu ambil nilai terbesar (maks) dan terkecil (min).<br><b>Uji turunan pertama (lokal)</b>: \(f'\) berubah dari \(+\) ke \(-\Rightarrow\) maks lokal; dari \(-\) ke \(+\Rightarrow\) min lokal; tidak berubah tanda \(\Rightarrow\) bukan ekstrem.<br><b>Uji turunan kedua (lokal)</b>: \(f'(c)=0,\ f''(c)<0\Rightarrow\) maks lokal; \(f''(c)>0\Rightarrow\) min lokal.`),
          C(raw`<b>UAS 2023 Sesi 2 C1.</b> \(f=x^4-2x^3+1\), \(f'=2x^2(2x-3)\). Tanda \(f'\): \(-,-,+\) (di sekitar 0 dan \(\frac32\)). Di \(x=0\) tanda tidak berubah, jadi bukan ekstrem (ini jebakan!). Min lokal di \(x=\frac32\) dengan nilai \(-\frac{11}{16}\).`) ]},
        { h: "1.4 Optimasi", b: [
          T(raw`Langkah: (1) gambar dan beri nama peubah; (2) tulis besaran yang dioptimalkan sebagai fungsi <b>satu</b> peubah (pakai kendala); (3) tentukan domain; (4) cari titik kritis; (5) uji dan simpulkan. Contoh: limas dari karton (UAS 2023 Sesi 1 C2): \(V(x)=\frac43x^2\sqrt{1-2x}\), maksimum di \(x=\frac25\).`),
          S(raw`Lupa memeriksa titik ujung selang saat mencari ekstrem global; menganggap setiap \(f'=0\) pasti ekstrem.`) ]}
      ]},
    { id: "antiturunan", no: 2, icon: "∫", title: "Antiturunan & Integral Tak Tentu", sub: "Rumus dasar dan masalah nilai awal",
      sections: [
        { h: "2.1 Definisi", b: [
          R(raw`\(F\) disebut <b>antiturunan</b> \(f\) pada \(I\) jika \(F'(x)=f(x)\) untuk semua \(x\in I\). Ditulis \[\int f(x)\,dx=F(x)+C.\]`),
          A(raw`<b>Mengapa ada "+C"?</b> Jika \(F'=G'=f\) pada selang \(I\), maka \((F-G)'=0\). Menurut Teorema Nilai Rata-rata, fungsi dengan turunan nol pada selang adalah konstan, jadi \(G=F+C\). Akibatnya semua antiturunan berbeda hanya sebesar konstanta.`) ]},
        { h: "2.2 Rumus dasar", b: [
          R(raw`\[\int x^r\,dx=\frac{x^{r+1}}{r+1}+C\ (r\ne-1)\qquad\int\frac1x\,dx=\ln|x|+C\]\[\int e^x\,dx=e^x+C\qquad\int a^x\,dx=\frac{a^x}{\ln a}+C\]\[\int\sin x\,dx=-\cos x+C\qquad\int\cos x\,dx=\sin x+C\]\[\int\sec^2x\,dx=\tan x+C\qquad\int\sec x\tan x\,dx=\sec x+C\]\[\int\frac{dx}{\sqrt{1-x^2}}=\sin^{-1}x+C\qquad\int\frac{dx}{1+x^2}=\tan^{-1}x+C\]\[\int\sinh x\,dx=\cosh x+C\qquad\int\cosh x\,dx=\sinh x+C\]<b>Linearitas:</b> \(\int[kf+g]\,dx=k\int f\,dx+\int g\,dx\).`),
          A(raw`Setiap rumus didapat dengan membalik rumus turunan. Contoh: \(\frac{d}{dx}\frac{x^{r+1}}{r+1}=\frac{(r+1)x^r}{r+1}=x^r\). Linearitas berasal dari \((kF+G)'=kF'+G'\).`) ]},
        { h: "2.3 Masalah nilai awal", b: [
          T(raw`Diberikan \(f'\) dan satu nilai \(f(x_0)=y_0\): integralkan untuk mendapat \(f+C\), lalu substitusi \(x_0\) untuk mencari \(C\).`),
          C(raw`<b>UAS 2025 Sesi 1 A1.</b> \(f'=8x^{3/5}-3x^{1/2}\), \(f(1)=0\Rightarrow f=5x^{8/5}-2x^{3/2}+C\), lalu \(C=-3\).`),
          S(raw`Menulis \(\int\frac1x=\frac{x^0}0\) (aturan pangkat tidak berlaku untuk \(r=-1\)); lupa \(+C\); menyederhanakan pecahan \(\frac{x^3-2\sqrt x+1}{x}\) dengan salah sebelum mengintegralkan.`) ]}
      ]},
    { id: "riemann", no: 3, icon: "Σ", title: "Notasi Sigma & Jumlah Riemann", sub: "Penjumlahan potongan kecil",
      sections: [
        { h: "3.1 Notasi sigma", b: [
          R(raw`\(\sum_{i=1}^n(ca_i+b_i)=c\sum a_i+\sum b_i\), \(\ \sum_{i=1}^nc=nc\)\[\sum_{i=1}^ni=\frac{n(n+1)}2,\qquad\sum_{i=1}^ni^2=\frac{n(n+1)(2n+1)}6,\qquad\sum_{i=1}^ni^3=\left[\frac{n(n+1)}2\right]^2\]`),
          A(raw`(i) Tulis \(S=1+2+\dots+n\) dan \(S=n+(n-1)+\dots+1\), lalu jumlahkan: \(2S=n(n+1)\).<br>(ii) Gunakan jumlah teleskopik \(\sum_{i=1}^n[(i+1)^3-i^3]=(n+1)^3-1\). Ruas kiri \(=\sum(3i^2+3i+1)=3\sum i^2+\frac{3n(n+1)}2+n\). Selesaikan untuk \(\sum i^2\): \(3\sum i^2=(n+1)^3-1-\frac{3n(n+1)}2-n=\frac{n(n+1)(2n+1)}2\).<br>(iii) Analog dengan teleskopik \((i+1)^4-i^4\).`) ]},
        { h: "3.2 Jumlah Riemann", b: [
          R(raw`Partisi \([a,b]\) menjadi \(n\) subselang sama panjang: \(\Delta x=\dfrac{b-a}n\), \(x_i=a+i\Delta x\).\[R_n=\sum_{i=1}^nf(\bar x_i)\Delta x,\] dengan \(\bar x_i=x_{i-1}\) (<b>kiri</b>), \(x_i\) (<b>kanan</b>), atau \(\frac{x_{i-1}+x_i}2\) (<b>tengah</b>).`),
          T(raw`<b>Makna geometri:</b> \(f(\bar x_i)\Delta x\) adalah luas persegi panjang setinggi \(f(\bar x_i)\) dan selebar \(\Delta x\). Jumlahnya menghampiri luas bertanda di bawah kurva.`),
          C(raw`<b>UAS 2023 S1 A4, 2024/25 S1 A3.</b> Data tabel \(x=2,\dots,8\) dengan \(n=3\): \(\Delta x=2\), titik kanan 4, 6, 8, sehingga \(R_3=2(g(4)+g(6)+g(8))\).<br><b>Limit jumlah ⇒ integral (UAS 2024/25 S2 A3, Latihan no. 5, Mockup 2025 A9).</b> Kenali \(\Delta x=\frac{b-a}n\) dan \(x_i=a+\frac{(b-a)i}n\). Contoh: \(\sum\frac\pi n\sin\frac{\pi i}n\to\int_0^\pi\sin x\,dx\). Atau \(\sum_{k=1}^n\frac k{kn+n^2}=\sum\frac1n\cdot\frac{k/n}{k/n+1}\to\int_0^1\frac x{x+1}dx\).`),
          C(raw`<b>Menghitung luas dengan definisi (Mockup 2025 A9).</b> \(\int_0^2x^2dx\) dengan jumlah kiri: \(L_n=\frac8{n^3}\sum_{i=0}^{n-1}i^2=\frac{4(n-1)(2n-1)}{3n^2}\to\frac83\).`),
          S(raw`Salah menentukan titik kiri/kanan (kiri: \(i=0..n-1\); kanan: \(i=1..n\)); salah menghitung \(\Delta x\) saat data tabel berjarak tidak satu.`) ]}
      ]},
    { id: "integral-tentu", no: 4, icon: "▦", title: "Integral Tentu & Sifat-sifatnya", sub: "Luas bertanda, simetri, periodik",
      sections: [
        { h: "4.1 Definisi", b: [
          R(raw`\[\int_a^bf(x)\,dx=\lim_{\|P\|\to0}\sum_{i=1}^nf(\bar x_i)\Delta x_i\] (jika limitnya ada). Fungsi yang kontinu (atau terbatas dengan banyak hingga titik diskontinu) pada \([a,b]\) <b>pasti terintegralkan</b>.<br><b>Tafsiran:</b> \(\int_a^bf\) = (luas di atas sumbu-\(x\)) − (luas di bawah sumbu-\(x\)) = <b>luas bertanda</b>.`) ]},
        { h: "4.2 Sifat-sifat", b: [
          R(raw`<ol><li>\(\int_a^af=0\); \(\int_b^af=-\int_a^bf\).</li><li>Linear: \(\int_a^b(kf+g)=k\int_a^bf+\int_a^bg\).</li><li>Penjumlahan selang: \(\int_a^cf=\int_a^bf+\int_b^cf\) (untuk sembarang urutan \(a,b,c\)).</li><li>Pembandingan: \(f\le g\) pada \([a,b]\Rightarrow\int_a^bf\le\int_a^bg\); batas: \(m(b-a)\le\int_a^bf\le M(b-a)\).</li><li>\(\left|\int_a^bf\right|\le\int_a^b|f|\).</li><li><b>Simetri:</b> \(f\) genap \(\Rightarrow\int_{-a}^af=2\int_0^af\); \(f\) ganjil \(\Rightarrow\int_{-a}^af=0\).</li><li><b>Periodik</b> dengan periode \(p\): \(\int_a^{a+p}f=\int_0^pf\) untuk setiap \(a\), sehingga \(\int_a^{a+kp}f=k\int_0^pf\).</li></ol>`),
          A(raw`<b>Asal sifat simetri.</b> \(\int_{-a}^af=\int_{-a}^0f+\int_0^af\). Pada integral pertama, substitusi \(u=-x\): \(\int_{-a}^0f(x)dx=\int_a^0f(-u)(-du)=\int_0^af(-u)du\). Jika \(f\) genap, \(f(-u)=f(u)\), sehingga total \(2\int_0^af\). Jika ganjil, \(f(-u)=-f(u)\), sehingga total 0.<br><b>Asal sifat periodik.</b> Tulis \(\int_a^{a+p}f=\int_a^pf+\int_p^{a+p}f\). Pada integral kedua, substitusi \(u=x-p\): \(\int_0^af(u+p)du=\int_0^af(u)du\). Jumlahnya \(\int_a^pf+\int_0^af=\int_0^pf\).`),
          T(raw`<b>Cara mengenali paritas:</b> genap × genap = genap, ganjil × ganjil = genap, ganjil × genap = ganjil. Contoh: \(x^2\sin2x\) ganjil, \(x^2f(x)\) dengan \(f\) ganjil adalah ganjil, \(\cos2x\) genap.`),
          C(raw`UAS 2025 S1 A5: \(\int_{-\pi/2}^{\pi/2}(x^2\sin2x+2)dx=0+2\pi\). UAS 2025 S2 A5: \(\int_{-4}^4(g+f(-x))=0+10\). Mockup 2025 A2: \(\int_0^2p=\int_1^3p\) (periode 2).<br><b>Luas bertanda dari grafik</b> (2023 S1 A2, 2025 S2 A2, Mockup 2023, Latihan 4): pecah grafik menjadi segitiga, trapesium, dan bagian lingkaran; beri tanda negatif untuk bagian di bawah sumbu.`),
          S(raw`\(\int_1^3f=\int_1^5f+\int_5^3f=\int_1^5f-\int_3^5f\). Kunci jawaban UAS 2023 S2 B2 keliru di sini (menjumlahkan alih-alih mengurangkan). Bedakan juga \(\int f\) (luas bertanda) dengan \(\int|f|\) (luas total).`) ]}
      ]},
    { id: "tdk", no: 5, icon: "⚡", title: "Teorema Dasar Kalkulus", sub: "TDK I & TDK II",
      sections: [
        { h: "5.1 TDK I", b: [
          R(raw`<b>TDK I.</b> Jika \(f\) kontinu pada \([a,b]\) dan \(F(x)=\int_a^xf(t)\,dt\), maka \(F'(x)=f(x)\).<br><b>Bentuk umum (dengan aturan rantai):</b>\[\frac{d}{dx}\int_{v(x)}^{u(x)}f(t)\,dt=f\big(u(x)\big)u'(x)-f\big(v(x)\big)v'(x).\]`),
          A(raw`\(F(x+h)-F(x)=\int_x^{x+h}f(t)dt\). Menurut Teorema Nilai Rata-rata untuk integral, ini sama dengan \(f(c)\cdot h\) untuk suatu \(c\) di antara \(x\) dan \(x+h\). Jadi \(\frac{F(x+h)-F(x)}h=f(c)\). Saat \(h\to0\), \(c\to x\), dan karena \(f\) kontinu, \(F'(x)=f(x)\).<br>Bentuk umum: misalkan \(G(u)=\int_a^uf\), maka \(\int_v^uf=G(u)-G(v)\). Aturan rantai memberi \(G'(u)u'-G'(v)v'=f(u)u'-f(v)v'\).`) ]},
        { h: "5.2 TDK II", b: [
          R(raw`<b>TDK II.</b> Jika \(f\) kontinu pada \([a,b]\) dan \(F\) sembarang antiturunan \(f\), maka \[\int_a^bf(x)\,dx=F(b)-F(a)=\big[F(x)\big]_a^b.\]`),
          A(raw`Misal \(G(x)=\int_a^xf\). Menurut TDK I, \(G'=f=F'\), sehingga \(G=F+C\). Dari \(G(a)=0\) diperoleh \(C=-F(a)\). Jadi \(\int_a^bf=G(b)=F(b)-F(a)\).`) ]},
        { h: "5.3 Penggunaan khas di UAS", b: [
          T(raw`<ul><li>Menghitung \(F'(c)\) dengan \(F\) berupa integral: 2023 S2 B3 (\(g'(1)=4\)), 2024/25 S2 A1, 2025 S1 A2, Mockup 2023 no. 3, Mockup 2025 A1.</li><li><b>Selang naik/turun dari \(F'\)</b>: 2024/25 S1 B1, \(F'=\sqrt{3+(x^2+x)^2}(2x+1)\Rightarrow\) naik pada \(x>-\frac12\).</li><li>Analisis \(h(x)=\int_0^xf\) dari grafik \(f\): \(h'=f\), \(h''=f'\) (Latihan no. 2).</li><li>Mencari \(f\) dan konstanta dari \(\int_a^xf=G(x)\): turunkan kedua ruas, lalu substitusi \(x=a\) agar ruas kiri bernilai 0 (2023 S1 A3).</li></ul>`),
          S(raw`Lupa mengalikan dengan \(u'(x)\); lupa tanda minus jika batas bawah fungsi atau batas ditukar, misalnya \(G(x)=\int_{2\sin x}^0\cos t^2\,dt=-\int_0^{2\sin x}\cos t^2\,dt\).`) ]}
      ]},
    { id: "tnr", no: 6, icon: "⚖", title: "Teorema Nilai Rata-rata Integral", sub: "Nilai rata-rata fungsi",
      sections: [
        { h: "Rumus inti", b: [
          R(raw`<b>Nilai rata-rata</b> \(f\) pada \([a,b]\): \[f_{\text{rata}}=\frac1{b-a}\int_a^bf(x)\,dx.\] <b>TNR Integral.</b> Jika \(f\) kontinu pada \([a,b]\), maka ada \(c\in[a,b]\) dengan \(f(c)=f_{\text{rata}}\), yaitu \(\int_a^bf=f(c)(b-a)\).`),
          A(raw`Nilai rata-rata \(n\) sampel \(\frac1n\sum f(x_i)=\frac1{b-a}\sum f(x_i)\Delta x\) menuju \(\frac1{b-a}\int_a^bf\) saat \(n\to\infty\). Untuk teoremanya: \(f\) kontinu punya min \(m\) dan maks \(M\) pada \([a,b]\), dan \(m\le f_{\text{rata}}\le M\) (sifat pembandingan). Menurut Teorema Nilai Antara, \(f\) mencapai setiap nilai di antara \(m\) dan \(M\), termasuk \(f_{\text{rata}}\).`),
          C(raw`<b>2023 S1 B3.</b> \(f=\cos2x\) pada \([-\frac\pi2,\frac\pi2]\): \(f_{\text{rata}}=0\), dan \(\cos2c=0\) memberi \(c=\pm\frac\pi4\). Serupa: 2024/25 S1 B2 (\(c=\pm\frac\pi6\)), 2023 S2 A3, Mockup 2025 A4.`),
          S(raw`Lupa membagi dengan \(b-a\); memberikan \(c\) di luar selang.`) ]}
      ]},
    { id: "substitusi", no: 7, icon: "🔁", title: "Metode Substitusi", sub: "Aturan rantai dibaca terbalik",
      sections: [
        { h: "Rumus inti", b: [
          R(raw`<b>Tak tentu:</b> \(\displaystyle\int f\big(g(x)\big)g'(x)\,dx=\int f(u)\,du\) dengan \(u=g(x)\).<br><b>Tentu:</b> \(\displaystyle\int_a^bf\big(g(x)\big)g'(x)\,dx=\int_{g(a)}^{g(b)}f(u)\,du\) (<b>batas ikut diganti</b>).`),
          A(raw`Aturan rantai dibaca terbalik: jika \(F'=f\), maka \(\frac{d}{dx}F(g(x))=f(g(x))g'(x)\). Jadi \(\int f(g(x))g'(x)dx=F(g(x))+C=F(u)+C\). Untuk integral tentu, terapkan TDK II: \(F(g(b))-F(g(a))\).`) ]},
        { h: "Strategi memilih \\(u\\)", b: [
          T(raw`<ul><li>Pilih \(u\) = "bagian dalam" yang turunannya (sampai faktor konstanta) ikut muncul: \(\int3x^2\sqrt{x^3+1}\,dx\) dengan \(u=x^3+1\); \(\int2x\cos x^2\,dx\) dengan \(u=x^2\).</li><li>Bentuk \(\frac{g'(x)}{g(x)}\) selalu memberi \(\ln|g(x)|\): \(\int\frac x{2x^2+1}dx=\frac14\ln(2x^2+1)+C\).</li><li>Integral dengan fungsi tak diketahui: \(\int_0^26x\,f(x^2+1)dx=3\int_1^5f(u)du=3[F(5)-F(1)]\) (2023 S2 A2).</li></ul>`),
          S(raw`Lupa mengganti batas; lupa faktor konstanta (misalnya \(du=2x\,dx\) sehingga \(6x\,dx=3\,du\)); mencampur \(x\) dan \(u\) dalam satu integral.`) ]}
      ]},
    { id: "numerik", no: 8, icon: "🧮", title: "Integrasi Numerik & Galat", sub: "Riemann, trapesium, Simpson",
      intro: raw`Digunakan jika antiturunan sulit dicari atau fungsi hanya diketahui dari tabel data. Dengan \(h=\Delta x=\frac{b-a}n\) dan \(f_i=f(x_i)\):`,
      sections: [
        { h: "Rumus-rumus", b: [
          R(raw`<b>Riemann kiri:</b> \(L_n=h(f_0+f_1+\dots+f_{n-1})\)<br><b>Riemann kanan:</b> \(R_n=h(f_1+\dots+f_n)\)<br><b>Riemann tengah:</b> \(M_n=h\,[f(m_1)+\dots+f(m_n)]\), \(m_i=\frac{x_{i-1}+x_i}2\)<br><b>Trapesium:</b> \[T_n=\frac h2\big[f_0+2f_1+2f_2+\dots+2f_{n-1}+f_n\big]=\frac{L_n+R_n}2\] <b>Simpson</b> (\(n\) genap): \[S_n=\frac h3\big[f_0+4f_1+2f_2+4f_3+\dots+4f_{n-1}+f_n\big]\] <b>Galat</b> (untuk suatu \(c\in[a,b]\)): \[|E_{L,R}|\le\frac{(b-a)^2}{2n}\max|f'|;\quad E_M=\frac{(b-a)^3}{24n^2}f''(c);\quad E_T=-\frac{(b-a)^3}{12n^2}f''(c);\quad E_S=-\frac{(b-a)^5}{180n^4}f^{(4)}(c).\]`),
          A(raw`<b>Asal rumus trapesium.</b> Pada subselang \([x_{i-1},x_i]\), kurva diganti tali busur, sehingga luasnya menjadi luas trapesium \(\frac h2(f_{i-1}+f_i)\). Jumlahkan untuk \(i=1..n\): setiap titik dalam terhitung dua kali, sedangkan titik ujung sekali.<br><b>Asal bentuk galat.</b> Kesalahan trapesium datang dari kelengkungan kurva (\(f''\)). Jika \(f''>0\) (cekung atas), tali busur berada di atas kurva, sehingga \(T_n\) terlalu besar (karena itu ada tanda minus pada \(E_T\)). Galat tiap subselang sebanding dengan \(h^3\); ada \(n\) subselang, jadi totalnya sebanding dengan \(nh^3=\frac{(b-a)^3}{n^2}\).`) ]},
        { h: "Langkah soal \"tentukan \\(n\\) agar \\(|E_n|\\le\\varepsilon\\)\"", b: [
          T(raw`<ol><li>Hitung \(f''\).</li><li>Cari \(K=\max_{[a,b]}|f''|\) (biasanya di ujung selang jika \(|f''|\) monoton).</li><li>Tulis \(\frac{(b-a)^3K}{12n^2}\le\varepsilon\) (trapesium) atau dengan 24 (tengah).</li><li>Selesaikan dan bulatkan \(n\) <b>ke atas</b>.</li></ol>`),
          C(raw`2025 S1 A8: \(f=x^2+\frac1x\) pada \([1,2]\), \(K=4\), sehingga \(\frac1{3n^2}\le0{,}001\) memberi \(n\ge19\). 2025 S2 A8: \(|f''|\le\frac32\), \(|E_6|\le\frac38\). 2023 S2 B4: \(T_4\) untuk \(\frac{15}x\) pada \([1,3]\) bernilai \(\frac{67}4\).`),
          S(raw`Lupa faktor 2 pada titik dalam; memakai \(\frac h2\) pada Riemann; membulatkan \(n\) ke bawah.`) ]}
      ]},
    { id: "luas", no: 9, icon: "◩", title: "Luas Daerah Bidang", sub: "Iris tegak atau mendatar",
      sections: [
        { h: "Rumus inti", b: [
          R(raw`<b>Iris tegak</b> (terhadap \(x\)): \(L=\displaystyle\int_a^b\big[f_{\text{atas}}(x)-f_{\text{bawah}}(x)\big]dx\).<br><b>Iris mendatar</b> (terhadap \(y\)): \(L=\displaystyle\int_c^d\big[g_{\text{kanan}}(y)-g_{\text{kiri}}(y)\big]dy\).<br>Jika kurva berpotongan di dalam selang: pecah integral atau gunakan \(\int|f-g|\).`),
          A(raw`Iris daerah menjadi persegi panjang tipis selebar \(\Delta x\) dan setinggi (atas − bawah): \(\Delta L\approx[f(x)-g(x)]\Delta x\). Jumlahkan, lalu ambil limit; hasilnya integral tentu menurut definisi Riemann.`) ]},
        { h: "Langkah sistematis", b: [
          T(raw`<ol><li>Sketsa kurva dan cari titik potong (samakan persamaannya).</li><li>Pilih arah irisan yang menghasilkan <b>satu</b> integral (jika batas kiri/kanan berganti rumus, coba iris arah lain).</li><li>Tentukan "atas − bawah" atau "kanan − kiri".</li><li>Integralkan.</li></ol>`),
          C(raw`2025 S2 A9: daerah antara \(y=\sqrt{x+2}\) dan \(x=\sqrt{2y}\). Iris mendatar: \(L=\int_0^2(\sqrt{2y}-(y^2-2))dy=4\), cukup satu integral. Iris tegak memerlukan dua integral. 2024/25 S1 A4: \(\int_0^3(18-2x^2)dx=36\). Mockup 2025 B1: \(\int_{1/e}^2(\ln x+1)dx=2\ln2+\frac1e\).`),
          S(raw`Mengurangkan dalam urutan yang salah sehingga luas negatif; lupa titik potong; lupa bahwa luas selalu positif.`) ]}
      ]},
    { id: "volume", no: 10, icon: "🧊", title: "Volume Benda Pejal", sub: "Iris, cakram, cincin, kulit tabung",
      intro: raw`Prinsip dasar: <b>Volume = ∫ (luas penampang) d(posisi)</b>. Semua metode di bawah adalah kasus khusus dari prinsip ini.`,
      sections: [
        { h: "10.1 Penampang diketahui (metode iris)", b: [
          R(raw`\(V=\displaystyle\int_a^bA(x)\,dx\), dengan \(A(x)\) = luas penampang yang tegak lurus sumbu-\(x\) di posisi \(x\).<br>Penampang persegi bersisi \(s\): \(A=s^2\); segitiga sama sisi: \(A=\frac{\sqrt3}4s^2\); setengah lingkaran berdiameter \(s\): \(A=\frac\pi8s^2\). Prisma tegak setinggi \(t\) dengan alas berluas \(L\): \(V=tL\).`),
          A(raw`Iris benda menjadi lempengan tipis setebal \(\Delta x\); volume tiap lempengan \(\approx A(x)\Delta x\). Jumlahkan, lalu ambil limit (prinsip Cavalieri).`),
          C(raw`2024/25 S1 C1(b): alas di bawah \(y=4-x^2\), penampang persegi: \(V=\int_0^2(4-x^2)^2dx=\frac{256}{15}\). 2025 S2 B1(b): tinggi tetap 3, sehingga \(V=3\cdot\frac{16}3=16\).`) ]},
        { h: "10.2 Metode cakram dan cincin (washer)", b: [
          R(raw`<b>Cakram</b> (diputar terhadap sumbu-\(x\)): \(V=\pi\displaystyle\int_a^b[R(x)]^2dx\).<br><b>Cincin</b>: \(V=\pi\displaystyle\int_a^b\big[R(x)^2-r(x)^2\big]dx\), dengan \(R\) = jari-jari luar dan \(r\) = jari-jari dalam.<br><b>Sumbu putar \(y=k\)</b>: jari-jari \(=|f(x)-k|\). Contoh: terhadap \(y=-1\), \(R=f(x)+1\); terhadap \(y=1\) untuk daerah di bawah garis tersebut, \(R=1-f_{\text{bawah}}\) dan \(r=1-f_{\text{atas}}\).`),
          A(raw`Irisan tegak yang diputar membentuk cakram tipis: tabung berjari-jari \(R\) dan setebal \(\Delta x\), dengan volume \(\pi R^2\Delta x\). Jika ada lubang, kurangi tabung dalam: \(\pi(R^2-r^2)\Delta x\).`),
          C(raw`2023 S2 B5: \(V=\pi\int_{-1}^2[(4-x^2)^2-(2-x)^2]dx\). 2024/25 S2 B4: terhadap \(y=-1\), \(V=\pi\int_0^4[(\sqrt x+1)^2-1^2]dx\). Mockup 2025 B1(b): terhadap \(y=1\), \(R=2\), \(r=1-\ln x\).`) ]},
        { h: "10.3 Metode kulit tabung (shell)", b: [
          R(raw`<b>Diputar terhadap sumbu-\(y\)</b> (irisan tegak): \[V=2\pi\int_a^b(\text{jari-jari})(\text{tinggi})\,dx=2\pi\int_a^bx\,h(x)\,dx.\] <b>Sumbu \(x=k\)</b>: jari-jari \(=|x-k|\). Contoh: terhadap \(x=-2\), jari-jari \(x+2\); terhadap \(x=4\) (daerah di kiri), jari-jari \(4-x\).`),
          A(raw`Irisan tegak setebal \(\Delta x\) pada jarak \(r\) dari sumbu, jika diputar, membentuk kulit tabung. Bila kulit itu "dibuka" menjadi lembaran, ukurannya: panjang \(2\pi r\) (keliling), tinggi \(h\), tebal \(\Delta x\). Volumenya \(\Delta V\approx2\pi r\,h\,\Delta x\).`),
          C(raw`2024/25 S2 A4: terhadap \(x=-2\), \(V=2\pi\int_0^2(x+2)(6-x-x^2)dx=40\pi\). 2023 S1 C1(c): terhadap \(x=a<0\), \(V=2\pi\int_0^1(x-a)(3x-3x^2)dx=\frac\pi2(1-2a)\). 2025 S2 B1(c): terhadap \(x=4\), \(V=\frac{256\pi}{15}\).`) ]},
        { h: "10.4 Memilih metode", b: [
          { t: "table", html: raw`<table class="tbl"><tr><th>Sumbu putar</th><th>Irisan tegak (terhadap \(x\))</th><th>Irisan mendatar (terhadap \(y\))</th></tr><tr><td>mendatar (\(y=k\))</td><td>cakram/cincin</td><td>kulit tabung</td></tr><tr><td>tegak (\(x=k\))</td><td>kulit tabung</td><td>cakram/cincin</td></tr></table>` },
          T(raw`Pilih metode yang menghasilkan satu integral dengan fungsi yang mudah (tidak perlu mencari invers yang rumit).`),
          S(raw`Menulis \(\pi(R-r)^2\) alih-alih \(\pi(R^2-r^2)\); lupa menggeser jari-jari saat sumbu putar bukan sumbu koordinat; memakai jari-jari kulit \(x\) padahal sumbunya \(x=k\).`) ]}
      ]},
    { id: "kerja", no: 11, icon: "🏗", title: "Kerja, Momen & Pusat Massa", sub: "Pegas, pompa, kabel, lamina",
      sections: [
        { h: "11.1 Definisi kerja", b: [
          R(raw`Gaya konstan: \(W=F\cdot d\). Gaya berubah \(F(x)\) sepanjang \([a,b]\): \(W=\displaystyle\int_a^bF(x)\,dx\). Satuan: joule (J) = N·m.`),
          A(raw`Pada potongan kecil \([x,x+\Delta x]\), gaya hampir konstan, sehingga \(\Delta W\approx F(x)\Delta x\). Jumlahkan, lalu ambil limit.`) ]},
        { h: "11.2 Pegas (Hukum Hooke)", b: [
          R(raw`\(F(x)=kx\) dengan \(x\) = pertambahan panjang dari <b>panjang alami</b>. \[W=\int_{x_1}^{x_2}kx\,dx=\frac k2\left(x_2^2-x_1^2\right).\]`),
          C(raw`<b>Mockup 2025 A8.</b> 10 N meregangkan 0,2 m, jadi \(k=50\), dan \(W=\int_0^{0{,}5}50x\,dx=6{,}25\) J. <b>2025 S1 B2</b>: pegas \(k=10\) ditarik dari tinggi 5 ke \(h\), sehingga gaya pegas \(10(h-5)\).`) ]},
        { h: "11.3 Memompa cairan", b: [
          R(raw`\[W=\int_{y_1}^{y_2}\underbrace{\rho g}_{\text{berat jenis}}\cdot\underbrace{A(y)}_{\text{luas irisan}}\cdot\underbrace{D(y)}_{\text{jarak angkat}}\,dy,\] dengan \(\rho g=10^4\) N/m³ untuk air (\(\rho=1000\) kg/m³, \(g=10\) m/s²) dan \(D(y)\) = (ketinggian tujuan) − \(y\).`),
          A(raw`Iris cairan menjadi lapisan mendatar setebal \(\Delta y\) pada ketinggian \(y\). Volume lapisan \(\Delta V=A(y)\Delta y\) dan beratnya \(\rho g\,\Delta V\). Lapisan ini harus diangkat sejauh \(D(y)\), jadi \(\Delta W=\rho g\,A(y)D(y)\Delta y\). Tiap lapisan diangkat sejauh berbeda, karena itu harus diintegralkan.`),
          { t: "table", html: raw`<p class="tbl-cap"><b>Luas irisan \(A(y)\) untuk berbagai bentuk tangki:</b></p><table class="tbl"><tr><th>Tangki</th><th>\(A(y)\)</th><th>Muncul di</th></tr><tr><td>Tabung jari-jari \(r\)</td><td>\(\pi r^2\)</td><td>2023 S1 B6</td></tr><tr><td>Kubus/balok \(p\times l\)</td><td>\(pl\)</td><td>2024/25 S1 B6</td></tr><tr><td>Kerucut/terpancung</td><td>\(\pi r(y)^2\), \(r\) linear dalam \(y\) (segitiga sebangun)</td><td>2024/25 S2 C2</td></tr><tr><td>Palung panjang \(L\), penampang \(y=x^2\)</td><td>\(L\cdot2\sqrt y\)</td><td>2023 S2 C2</td></tr><tr><td>Setengah bola jari-jari \(R\)</td><td>\(\pi(2Ry-y^2)\) (\(y\) dari dasar)</td><td>prediksi</td></tr></table>` },
          C(raw`<b>2024/25 S2 C2.</b> Kerucut terpancung: jari-jari dasar 1, atas 2, tinggi 2. Dengan segitiga sebangun, \(r(y)=1+\frac y2\). Air setinggi 1 m dipompa ke ketinggian \(b\): \(W=10^4\int_0^1\frac\pi4(y+2)^2(b-y)dy\).`) ]},
        { h: "11.4 Kabel/rantai yang ditarik", b: [
          R(raw`Kabel dengan kepadatan \(\delta\) kg/m (berat \(\delta g\) N/m). Jika ujung kabel naik ke ketinggian \(h\), panjang yang masih menggantung \(=\ell(h)\), sehingga gaya \(=\delta g\,\ell(h)\) (+ beban/pegas). \(W=\int F(h)\,dh\).`),
          C(raw`<b>2025 S1 B2.</b> Katrol di ketinggian 15 m: \(\ell=15-h\). \(W_{0\to5}=\int_0^520(15-h)dh=1250\) J. Setelah kabel tersangkut pegas: \(F=20(15-h)+10(h-5)\), dan total kerja 2750 J.`) ]},
        { h: "11.5 Momen dan pusat massa", b: [
          R(raw`<b>Batang</b> dengan kepadatan \(\delta(x)\) pada \([a,b]\): massa \(m=\int_a^b\delta\,dx\), momen \(M=\int_a^bx\,\delta\,dx\), pusat massa \(\bar x=\frac Mm\).<br><b>Lamina homogen</b> di antara \(f\) (atas) dan \(g\) (bawah): \[\bar x=\frac{\int x(f-g)\,dx}{\int(f-g)\,dx},\qquad\bar y=\frac{\int\frac12(f^2-g^2)\,dx}{\int(f-g)\,dx}.\] <b>Teorema Pappus:</b> volume benda putar \(=2\pi\cdot\bar r\cdot L\) (\(\bar r\) = jarak sentroid ke sumbu, \(L\) = luas daerah).`),
          A(raw`Momen massa titik \(m_i\) terhadap titik 0 adalah \(x_im_i\); pusat massa memenuhi \(\bar x\sum m_i=\sum x_im_i\). Untuk benda kontinu, \(m_i\approx\delta(x)\Delta x\), sehingga jumlahnya menjadi integral. Untuk \(\bar y\) lamina, pusat setiap irisan tegak berada di ketinggian \(\frac{f+g}2\), sehingga momennya \(\frac{f+g}2(f-g)\Delta x=\frac12(f^2-g^2)\Delta x\).`),
          S(raw`Jarak angkat dihitung ke bibir tangki, padahal soal meminta ke titik di atasnya; lupa mengalikan dengan berat jenis; salah memilih titik nol sumbu-\(y\).`) ]}
      ]},
    { id: "invers", no: 12, icon: "↩", title: "Fungsi Invers & Turunannya", sub: "Rumus \\((f^{-1})'\\)",
      sections: [
        { h: "Rumus inti", b: [
          R(raw`\(f\) punya invers jika \(f\) <b>satu-ke-satu</b>. Cukup: \(f\) monoton murni (misalnya \(f'>0\) atau \(f'<0\) pada selangnya).<br>\(f^{-1}(y)=x\iff f(x)=y\); \(f^{-1}(f(x))=x\), \(f(f^{-1}(y))=y\); grafik \(f^{-1}\) adalah cerminan grafik \(f\) terhadap garis \(y=x\).<br><b>Turunan invers:</b> \[\left(f^{-1}\right)'(y_0)=\frac1{f'(x_0)},\qquad\text{dengan }f(x_0)=y_0,\ f'(x_0)\ne0.\]`),
          A(raw`Turunkan identitas \(f\big(f^{-1}(y)\big)=y\) terhadap \(y\) dengan aturan rantai: \(f'\big(f^{-1}(y)\big)\cdot(f^{-1})'(y)=1\). Jadi \((f^{-1})'(y)=\frac1{f'(f^{-1}(y))}\). Secara geometri, kemiringan garis singgung tercermin terhadap \(y=x\) menjadi kebalikannya.`) ]},
        { h: "Langkah", b: [
          T(raw`<ol><li>Cari \(x_0\) yang memenuhi \(f(x_0)=y_0\) (tebak nilai sederhana: \(0,\pm1,2\)).</li><li>Hitung \(f'(x_0)\).</li><li>Jawab \(\frac1{f'(x_0)}\).</li></ol>`),
          C(raw`2024/25 S1 A6: \(f=\sqrt{x+9}\), \(f(7)=4\), \(f'(7)=\frac18\), jadi jawabannya 8. 2024/25 S2 A5 dan Mockup 2025 A7: data \(f'(5)\) adalah pengecoh; yang dipakai \(f'(x_0)\) dengan \(f(x_0)=5\). 2025 S2 A6: \(e^{2x}+8=9\Rightarrow x=0\Rightarrow\frac12\). Latihan 6: \(f(-1)=-5\), \(f'(-1)=12\).`),
          S(raw`Menghitung \(\frac1{f'(y_0)}\) alih-alih \(\frac1{f'(x_0)}\); ini jebakan yang paling sering dipakai.`) ]}
      ]},
    { id: "ln-exp", no: 13, icon: "e", title: "Logaritma Asli & Eksponen Asli", sub: "\\(\\ln x\\), \\(e^x\\), turunan logaritmik",
      sections: [
        { h: "13.1 Logaritma asli", b: [
          R(raw`<b>Definisi:</b> \(\ln x=\displaystyle\int_1^x\frac1t\,dt,\ x>0\).<br><b>Turunan:</b> \(\dfrac{d}{dx}\ln x=\dfrac1x\), \(\dfrac{d}{dx}\ln|u|=\dfrac{u'}u\); <b>integral:</b> \(\int\frac1x\,dx=\ln|x|+C\), \(\int\frac{u'}u\,dx=\ln|u|+C\).<br><b>Sifat:</b> \(\ln1=0\), \(\ln(ab)=\ln a+\ln b\), \(\ln\frac ab=\ln a-\ln b\), \(\ln a^r=r\ln a\).`),
          A(raw`Turunan langsung dari TDK I: \(\frac{d}{dx}\int_1^x\frac1t\,dt=\frac1x\).<br><b>Sifat \(\ln(ab)\)</b>: untuk \(a\) tetap, \(\frac{d}{dx}\ln(ax)=\frac a{ax}=\frac1x=\frac{d}{dx}\ln x\), sehingga \(\ln(ax)=\ln x+C\). Substitusi \(x=1\) memberi \(C=\ln a\).<br><b>Untuk \(\ln|x|\) dengan \(x<0\)</b>: \(\frac{d}{dx}\ln(-x)=\frac{-1}{-x}=\frac1x\).`) ]},
        { h: "13.2 Turunan logaritmik", b: [
          T(raw`Untuk fungsi berbentuk hasil kali/bagi/pangkat rumit, atau bentuk \(f(x)^{g(x)}\): ambil \(\ln\) kedua ruas, turunkan, lalu kalikan dengan \(y\).`),
          R(raw`\[y=f(x)^{g(x)}\Rightarrow\ln y=g\ln f\Rightarrow y'=y\left(g'\ln f+g\frac{f'}f\right).\] Contoh: \((x^x)'=x^x(\ln x+1)\).`),
          C(raw`Mockup 2023 no. 4: \(y=\frac{\sqrt{x^2+1}}{(x-1)^2}\Rightarrow\ln y=\frac12\ln(x^2+1)-2\ln(x-1)\Rightarrow\frac{y'}y=\frac x{x^2+1}-\frac2{x-1}\). Mockup 2025 A5: \((x^x)'\).`) ]},
        { h: "13.3 Eksponen asli", b: [
          R(raw`<b>Definisi:</b> \(\exp=\ln^{-1}\), yaitu \(y=e^x\iff x=\ln y\); bilangan \(e\) memenuhi \(\ln e=1\) (\(e\approx2{,}71828\)).<br>\(e^{\ln x}=x\ (x>0)\), \(\ln e^x=x\), \(e^{a+b}=e^ae^b\), \((e^a)^b=e^{ab}\).<br>\(\dfrac{d}{dx}e^u=e^uu'\), \(\ \int e^uu'\,dx=e^u+C\).`),
          A(raw`\(\ln\) naik (\(\frac1x>0\)), jadi punya invers. Dengan rumus turunan invers: \(y=e^x\), \(x=\ln y\), sehingga \(\frac{dy}{dx}=\frac1{dx/dy}=\frac1{1/y}=y=e^x\).`),
          S(raw`\(\frac{d}{dx}\ln(3x-5)=\frac3{3x-5}\), bukan \(\frac1{3x-5}\) (kunci 2023 S2 keliru di sini); \(\ln(a+b)\ne\ln a+\ln b\); lupa nilai mutlak pada \(\int\frac1x\).`) ]}
      ]},
    { id: "ax", no: 14, icon: "aˣ", title: "Fungsi \\(a^x\\) dan \\(\\log_a x\\)", sub: "Basis umum",
      sections: [
        { h: "Rumus inti", b: [
          R(raw`<b>Definisi</b> (\(a>0\)): \(a^x=e^{x\ln a}\); \(\log_ax=\dfrac{\ln x}{\ln a}\ (a\ne1)\).\[\frac{d}{dx}a^x=a^x\ln a,\qquad\int a^x\,dx=\frac{a^x}{\ln a}+C,\qquad\frac{d}{dx}\log_ax=\frac1{x\ln a}.\] Sifat eksponen: \(a^{m+n}=a^ma^n\), \(a^{m-n}=\frac{a^m}{a^n}\), \((a^m)^n=a^{mn}\).`),
          A(raw`\(\frac{d}{dx}e^{x\ln a}=e^{x\ln a}\cdot\ln a=a^x\ln a\). Untuk \(\log_a\): dari \(y=\log_ax\), \(a^y=x\); ambil \(\ln\): \(y\ln a=\ln x\), sehingga \(\log_ax=\frac{\ln x}{\ln a}\), lalu turunkan.`),
          C(raw`2023 S2 A5: \(2^a=3,\ 2^b=6\Rightarrow2^{2a-b}=\frac96\); \(\int_1^22^x=\frac2{\ln2}\). 2023 S1 B5: \((\log_3x)'=\frac1{x\ln3}\). 2024/25 S1 A7: \(\int_5^{15}\frac{dx}{x\ln2}=\log_23\). 2024/25 S2 A7: \(\int_1^22^x\ln2\,dx=2\).`),
          S(raw`\(\frac{d}{dx}a^x=xa^{x-1}\) (salah, itu aturan pangkat untuk \(x^n\)); bedakan \(x^a\) (basis berubah) dan \(a^x\) (pangkat berubah).`) ]}
      ]},
    { id: "model", no: 15, icon: "🌡", title: "Pertumbuhan, Peluruhan & Pendinginan", sub: "Model eksponensial",
      sections: [
        { h: "15.1 Model eksponensial", b: [
          R(raw`\[\frac{dy}{dt}=ky\ \text{(laju sebanding dengan jumlah)}\Longrightarrow y(t)=y_0e^{kt}.\] \(k>0\): tumbuh; \(k<0\): meluruh.<br><b>Waktu paruh \(T\)</b>: \(e^{kT}=\frac12\Rightarrow k=-\frac{\ln2}T\), sehingga \(y=y_0\left(\frac12\right)^{t/T}\). <b>Waktu ganda</b>: \(k=\frac{\ln2}{T_2}\).`),
          A(raw`Pisahkan peubah: \(\frac{dy}y=k\,dt\Rightarrow\ln|y|=kt+C\Rightarrow y=Ae^{kt}\). Di \(t=0\): \(A=y_0\).`),
          T(raw`<b>Trik dua data:</b> jika \(y(t_1)\) dan \(y(t_2)\) diketahui, bagi keduanya: \(e^{k(t_2-t_1)}=\frac{y(t_2)}{y(t_1)}\). Contoh 2024/25 S2 B6: \(e^{3k}=8\Rightarrow e^k=2\).`),
          C(raw`2023 S1 A5 (waktu paruh 500 tahun): \(y(250)=12\cdot2^{-1/2}=6\sqrt2\). 2023 S2 B6: \(t=\frac{20\ln5}{\ln3}\). Latihan 3: \(t=\frac{10\ln3}{\ln2}\).`) ]},
        { h: "15.2 Hukum pendinginan Newton", b: [
          R(raw`\[\frac{dT}{dt}=k(T-T_s)\Longrightarrow T(t)=T_s+(T_0-T_s)e^{kt},\] dengan \(T_s\) = suhu sekitar dan \(k<0\). \(\lim_{t\to\infty}T=T_s\).`),
          A(raw`Misalkan \(u=T-T_s\), maka \(u'=ku\), sehingga \(u=u_0e^{kt}\).`),
          C(raw`<b>2024/25 S1 B5.</b> \(T=R+60e^{kt}\), \(T(1)=60\), \(T(2)=45\). Dengan \(q=e^k\): \(60q-60q^2=15\Rightarrow(2q-1)^2=0\Rightarrow q=\frac12\), jadi \(R=30\).`) ]},
        { h: "15.3 Pertumbuhan menuju batas", b: [
          R(raw`\[\frac{dy}{dt}=a-ky\ \text{dengan }y(0)=0\Longrightarrow y=\frac ak\left(1-e^{-kt}\right),\] dan nilai jenuhnya \(\frac ak\).`),
          C(raw`<b>2025 S2 B2.</b> Polutan danau \(y'=5-ky\); setengah jenuh pada hari ke-20 \(\Rightarrow k=\frac{\ln2}{20}\).`),
          S(raw`Tanda \(k\) terbalik; memakai log basis 10 alih-alih \(\ln\); menganggap waktu paruh berarti \(y=y_0-\frac{y_0}2t\) (linear).`) ]}
      ]},
    { id: "trig-invers", no: 16, icon: "θ", title: "Fungsi Trigonometri Invers", sub: "Nilai utama & segitiga bantu",
      sections: [
        { h: "Tabel inti", b: [
          { t: "table", html: raw`<table class="tbl"><tr><th>Fungsi</th><th>Domain</th><th>Range (nilai utama)</th><th>Turunan</th></tr><tr><td>\(\sin^{-1}x\)</td><td>\([-1,1]\)</td><td>\([-\frac\pi2,\frac\pi2]\)</td><td>\(\dfrac1{\sqrt{1-x^2}}\)</td></tr><tr><td>\(\cos^{-1}x\)</td><td>\([-1,1]\)</td><td>\([0,\pi]\)</td><td>\(\dfrac{-1}{\sqrt{1-x^2}}\)</td></tr><tr><td>\(\tan^{-1}x\)</td><td>\(\mathbb R\)</td><td>\((-\frac\pi2,\frac\pi2)\)</td><td>\(\dfrac1{1+x^2}\)</td></tr><tr><td>\(\sec^{-1}x\)</td><td>\(|x|\ge1\)</td><td>\([0,\pi],\ne\frac\pi2\)</td><td>\(\dfrac1{|x|\sqrt{x^2-1}}\)</td></tr></table>` },
          R(raw`Integral: \[\int\frac{dx}{\sqrt{a^2-x^2}}=\sin^{-1}\frac xa+C,\quad\int\frac{dx}{a^2+x^2}=\frac1a\tan^{-1}\frac xa+C,\quad\int\frac{dx}{x\sqrt{x^2-a^2}}=\frac1a\sec^{-1}\frac{|x|}a+C.\]`),
          A(raw`Fungsi trigonometri tidak satu-ke-satu, jadi domainnya dibatasi agar punya invers (karena itu ada "nilai utama").<br><b>Turunan \(\sin^{-1}\)</b>: \(y=\sin^{-1}x\iff\sin y=x\). Turunkan: \(\cos y\cdot y'=1\Rightarrow y'=\frac1{\cos y}=\frac1{\sqrt{1-\sin^2y}}=\frac1{\sqrt{1-x^2}}\) (\(\cos y\ge0\) pada range).<br><b>Turunan \(\tan^{-1}\)</b>: \(\tan y=x\Rightarrow\sec^2y\cdot y'=1\Rightarrow y'=\frac1{1+\tan^2y}=\frac1{1+x^2}\).`) ]},
        { h: "Komposisi: gunakan segitiga siku-siku", b: [
          T(raw`Untuk \(\text{trig}\big(\text{trig}^{-1}(r)\big)\) seperti \(\tan(\sin^{-1}\frac37)\): misalkan \(\theta=\sin^{-1}\frac37\), gambar segitiga dengan sisi depan 3 dan miring 7, sehingga sisi samping \(\sqrt{40}\) dan \(\tan\theta=\frac3{\sqrt{40}}\).`),
          C(raw`2025 S1 A7: \(\frac{3\sqrt{10}}{20}\). 2024/25 S2 A8: \(\cos^{-1}(\sin\frac\pi6)=\cos^{-1}\frac12=\frac\pi3\). Mockup 2025 A6: \(\cos^{-1}(\cos(-\pi))=\pi\) (bukan \(-\pi\), karena range \([0,\pi]\)). Mockup 2025 A4: \(\int_0^{\sqrt3}\frac{dx}{1+x^2}=\frac\pi3\).`),
          S(raw`\(\sin^{-1}x\ne\frac1{\sin x}\); \(\cos^{-1}(\cos a)=a\) hanya jika \(a\in[0,\pi]\).`) ]}
      ]},
    { id: "hiperbolik", no: 17, icon: "∿", title: "Fungsi Hiperbolik", sub: "\\(\\sinh\\), \\(\\cosh\\), \\(\\tanh\\)",
      sections: [
        { h: "Rumus inti", b: [
          R(raw`\[\sinh x=\frac{e^x-e^{-x}}2,\quad\cosh x=\frac{e^x+e^{-x}}2,\quad\tanh x=\frac{\sinh x}{\cosh x}.\] <b>Identitas:</b> \(\cosh^2x-\sinh^2x=1\), \(\cosh x+\sinh x=e^x\), \(\cosh x-\sinh x=e^{-x}\); sinh ganjil, cosh genap; \(\cosh0=1\), \(\sinh0=0\).<br><b>Turunan:</b> \((\sinh x)'=\cosh x\), \((\cosh x)'=\sinh x\) (tanpa tanda minus!), \((\tanh x)'=\text{sech}^2x\).<br><b>Invers:</b> \(\sinh^{-1}x=\ln\left(x+\sqrt{x^2+1}\right)\), \(\cosh^{-1}x=\ln\left(x+\sqrt{x^2-1}\right)\ (x\ge1)\), \(\tanh^{-1}x=\frac12\ln\frac{1+x}{1-x}\).<br><b>Nilai di \(\ln a\):</b> \(\cosh(\ln a)=\dfrac{a+a^{-1}}2\), \(\sinh(\ln a)=\dfrac{a-a^{-1}}2\).`),
          A(raw`Identitas: \(\cosh^2-\sinh^2=\frac{(e^x+e^{-x})^2-(e^x-e^{-x})^2}4=\frac44=1\). Turunan: \(\frac{d}{dx}\frac{e^x-e^{-x}}2=\frac{e^x+e^{-x}}2\). Invers sinh: dari \(x=\frac{e^y-e^{-y}}2\), kalikan \(2e^y\): \(e^{2y}-2xe^y-1=0\). Ini persamaan kuadrat dalam \(e^y\), sehingga \(e^y=x+\sqrt{x^2+1}\) (ambil akar yang positif). Nilai di \(\ln a\): \(e^{\ln a}=a\) dan \(e^{-\ln a}=\frac1a\).`),
          C(raw`2024/25 S1 A8: \(\cosh(\ln3)=\frac{3+\frac13}2=\frac53\). 2025 S2 A7: \(f'=12\cosh x-6\sinh x\), sehingga \(f'(\ln3)=20-8=12\). Bila diketahui \(\sinh x=\frac34\): \(\cosh x=\frac54\) dan \(e^x=2\).`),
          S(raw`Menulis \((\cosh x)'=-\sinh x\) (terbawa rumus trigonometri); \(\cosh^2+\sinh^2\ne1\).`) ]}
      ]},
    { id: "pd", no: 18, icon: "∂", title: "Persamaan Diferensial Orde Satu", sub: "Terpisahkan, linear, campuran",
      intro: raw`Persamaan diferensial (PD) adalah persamaan yang memuat turunan fungsi yang dicari. <b>Solusi umum</b> memuat konstanta \(C\); <b>solusi khusus</b> didapat dari syarat awal. Cara memeriksa solusi: substitusikan kembali ke PD.`,
      sections: [
        { h: "18.1 PD terpisahkan", b: [
          R(raw`\[\frac{dy}{dx}=g(x)h(y)\Longrightarrow\int\frac{dy}{h(y)}=\int g(x)\,dx+C.\]`),
          A(raw`Tulis \(\frac1{h(y)}\frac{dy}{dx}=g(x)\). Jika \(H'(y)=\frac1{h(y)}\), aturan rantai memberi \(\frac{d}{dx}H(y(x))=g(x)\). Integralkan terhadap \(x\).`),
          C(raw`2023 S1 B1: \(y'=\frac{4x^3}{y^2}\Rightarrow\frac{y^3}3=x^4+C_1\Rightarrow y=\sqrt[3]{3x^4+C}\). Latihan 1: \(y'=xy\Rightarrow y=Ae^{x^2/2}\).`) ]},
        { h: "18.2 PD linear orde satu", b: [
          R(raw`<b>Bentuk baku:</b> \(y'+P(x)y=Q(x)\). <b>Faktor integrasi:</b> \(\mu(x)=e^{\int P(x)dx}\) (tanpa \(+C\)). \[(\mu y)'=\mu Q\Longrightarrow y=\frac1\mu\left[\int\mu Q\,dx+C\right].\]`),
          A(raw`Cari \(\mu\) agar ruas kiri \(\mu y'+\mu Py\) menjadi turunan hasil kali \((\mu y)'=\mu y'+\mu'y\). Syaratnya \(\mu'=\mu P\), yaitu PD terpisahkan \(\frac{\mu'}\mu=P\), sehingga \(\ln\mu=\int P\) dan \(\mu=e^{\int P}\). Setelah dikalikan \(\mu\), PD menjadi \((\mu y)'=\mu Q\), lalu integralkan.`),
          T(raw`<b>Langkah</b><ol><li>Bagi dengan koefisien \(y'\) untuk mendapat bentuk baku (contoh: \(xy'+3y=e^{x^3}\) menjadi \(y'+\frac3xy=\frac{e^{x^3}}x\)).</li><li>Hitung \(\mu=e^{\int P}\) dan sederhanakan (\(e^{3\ln|x|}=|x|^3\), \(e^{\frac12\ln(2x+1)}=\sqrt{2x+1}\)).</li><li>Tulis \((\mu y)'=\mu Q\), lalu integralkan (sering memakai substitusi).</li><li>Bagi dengan \(\mu\); gunakan syarat awal untuk \(C\).</li></ol>`),
          C(raw`2024/25 S2 C1: \((2x+1)y'+y=\sqrt{2x+1}\cos x\Rightarrow\mu=\sqrt{2x+1}\Rightarrow y=\frac{\sin x+C}{\sqrt{2x+1}}\). 2025 S1 B1: \(\mu=x^3\Rightarrow y=\frac{e^{x^3}}{3x^3}+\frac C{x^3}\).`) ]},
        { h: "18.3 Masalah campuran (tangki larutan)", b: [
          R(raw`\[V(t)=V_0+(r_{\text{in}}-r_{\text{out}})t,\qquad\frac{dy}{dt}=\underbrace{c_{\text{in}}r_{\text{in}}}_{\text{garam masuk}}-\underbrace{\frac y{V(t)}r_{\text{out}}}_{\text{garam keluar}},\] dengan \(y\) = jumlah zat (kg) dan \(\frac yV\) = konsentrasi dalam tangki.`),
          A(raw`Prinsip neraca: laju perubahan = laju masuk − laju keluar. Laju zat = (konsentrasi) × (laju volume). Karena larutan tercampur rata, konsentrasi yang keluar sama dengan konsentrasi dalam tangki, \(\frac yV\). Jika \(r_{\text{in}}\ne r_{\text{out}}\), \(V\) berubah terhadap waktu sehingga PD menjadi linear dengan \(P=\frac{r_{\text{out}}}{V(t)}\).`),
          C(raw`2024/25 S1 C2: \(V=1000-10t\), \(y'=0{,}2-\frac{2y}{100-t}\), faktor integrasi \((100-t)^{-2}\). Mockup 2025 B2: \(V=100+t\); PD konsentrasi \(c'=\frac{y'}V-\frac{cV'}V\) menghasilkan \(c'+\frac3{100+t}c=\frac6{100+t}\).`),
          S(raw`Lupa membagi dengan koefisien \(y'\) sebelum menghitung \(\mu\); menambahkan \(C\) pada \(\mu\); lupa membagi \(C\) dengan \(\mu\); memakai \(V\) konstan padahal laju masuk ≠ laju keluar.`) ]}
      ]}
  ];

  window.RUMUS_TABEL = [
    ["Aturan pangkat", raw`\(\int x^rdx=\frac{x^{r+1}}{r+1}+C\ (r\ne-1)\), \(\int\frac{dx}x=\ln|x|+C\)`],
    ["Jumlah khusus", raw`\(\sum i=\frac{n(n+1)}2\), \(\sum i^2=\frac{n(n+1)(2n+1)}6\), \(\sum i^3=\left(\frac{n(n+1)}2\right)^2\)`],
    ["Jumlah Riemann", raw`\(\Delta x=\frac{b-a}n\), \(\int_a^bf=\lim\sum f(x_i)\Delta x\)`],
    ["Simetri / periodik", raw`genap: \(2\int_0^a\); ganjil: 0; \(\int_a^{a+p}f=\int_0^pf\)`],
    ["TDK I", raw`\(\frac{d}{dx}\int_v^uf=f(u)u'-f(v)v'\)`],
    ["TDK II", raw`\(\int_a^bf=F(b)-F(a)\)`],
    ["Nilai rata-rata", raw`\(f_{\text{rata}}=\frac1{b-a}\int_a^bf=f(c)\)`],
    ["Substitusi", raw`\(\int_a^bf(g)g'dx=\int_{g(a)}^{g(b)}f(u)du\)`],
    ["Trapesium", raw`\(\frac h2[f_0+2f_1+\dots+2f_{n-1}+f_n]\), \(|E|\le\frac{(b-a)^3}{12n^2}\max|f''|\)`],
    ["Riemann tengah", raw`\(h\sum f(m_i)\), \(|E|\le\frac{(b-a)^3}{24n^2}\max|f''|\)`],
    ["Luas", raw`\(\int(\text{atas}-\text{bawah})dx\) atau \(\int(\text{kanan}-\text{kiri})dy\)`],
    ["Volume", raw`\(\int A(x)dx\); \(\pi\int R^2\); \(\pi\int(R^2-r^2)\); \(2\pi\int r\,h\)`],
    ["Kerja", raw`\(\int F\,dx\); pegas \(\frac k2(x_2^2-x_1^2)\); pompa \(\int\rho g\,A(y)D(y)\,dy\)`],
    ["Pusat massa", raw`\(\bar x=\frac{\int x\delta}{\int\delta}\); lamina \(\bar y=\frac{\int\frac12(f^2-g^2)}{\int(f-g)}\)`],
    ["Turunan invers", raw`\((f^{-1})'(y_0)=\frac1{f'(x_0)}\), \(f(x_0)=y_0\)`],
    ["Log & eksponen", raw`\((\ln u)'=\frac{u'}u\), \((e^u)'=e^uu'\), \((a^x)'=a^x\ln a\), \(\log_ax=\frac{\ln x}{\ln a}\)`],
    ["Invers trigonometri", raw`\((\sin^{-1}x)'=\frac1{\sqrt{1-x^2}}\), \((\tan^{-1}x)'=\frac1{1+x^2}\), \((\sec^{-1}x)'=\frac1{|x|\sqrt{x^2-1}}\)`],
    ["Hiperbolik", raw`\(\cosh^2-\sinh^2=1\), \((\sinh)'=\cosh\), \((\cosh)'=\sinh\), \(\cosh(\ln a)=\frac{a+1/a}2\)`],
    ["Pertumbuhan", raw`\(y'=ky\Rightarrow y=y_0e^{kt}\); waktu paruh \(k=-\frac{\ln2}T\)`],
    ["Pendinginan Newton", raw`\(T=T_s+(T_0-T_s)e^{kt}\)`],
    ["PD linear", raw`\(y'+Py=Q\), \(\mu=e^{\int P}\), \((\mu y)'=\mu Q\)`],
    ["Campuran", raw`\(y'=c_{\text{in}}r_{\text{in}}-\frac y{V(t)}r_{\text{out}}\)`]
  ];
})();
