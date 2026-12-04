/* Arsip Soal & Pembahasan UAS MA1101 — bagian 3 (2022–2023) */
window.ARSIP = window.ARSIP || [];
(function (R) {
  const P = (n, q, d, t, j, a, x) => Object.assign({ n, q, d, t, j, a }, x || {});
  const raw = String.raw;

  R.push({
    id: "2022", title: "UAS 2022/2023 (Tipe ▲ dan ■)", info: "Kamis, 8 Desember 2022, 120 menit. A (5 soal isian), B (6 uraian singkat), C (2 uraian panjang). Bagian A ada dua tipe: ▲ (Tipe 1) dan ■ (Tipe 2).",
    parts: [
      { name: "Bagian A – Tipe ▲", items: [
        P("A1", raw`\(\int_1^4f=7\), \(\int_4^6f=10\), \(\int_4^6g=3\). (a) \(\int_1^6f\) (b) \(\int_4^6(f+g)\).`,
          raw`Nilai-nilai integral.`, raw`(a), (b).`,
          raw`(a) \(7+10=17\). (b) \(10+3=13\).`,
          raw`(a) 17; (b) 13`),
        P("A2", raw`\(f(x)=\log_6(3x)\). (a) Jika \(f(a)=1\), \(a=?\) (b) Jika \(f(b)=5\), \(f(3b^2)=?\)`,
          raw`Sifat logaritma.`, raw`\(a\), \(f(3b^2)\).`,
          raw`(a) \(3a=6\Rightarrow a=2\). (b) \(f(3b^2)=\log_6(9b^2)=\log_6(3b)^2=2\log_6(3b)=2\cdot5=10\).`,
          raw`(a) \(a=2\); (b) 10`),
        P("A3", raw`Kawat panjang 8 cm, rapat massa \(\delta(x)=2x\) g/cm. Momen total terhadap ujung kiri \(=\int_0^bg(x)dx\). Tentukan \(b\) dan \(g(x)\).`,
          raw`\(\Delta M\approx x\,\delta(x)\Delta x\).`, raw`\(b,g\).`,
          raw`\(M=\int_0^8x\cdot2x\,dx\).`,
          raw`\(b=8\) dan \(g(x)=2x^2\)`),
        P("A4", raw`\(F(x)=\int_x^1\sqrt{t^4+3}\,dt\). (a) \(F(1)\) (b) \(F'(1)\).`,
          raw`\(F(x)=-\int_1^x\sqrt{t^4+3}dt\).`, raw`\(F(1)\), \(F'(1)\).`,
          raw`(a) \(F(1)=\int_1^1=0\). (b) \(F'(x)=-\sqrt{x^4+3}\), \(F'(1)=-2\).`,
          raw`(a) 0; (b) \(-2\)`),
        P("A5", raw`Data kecepatan kendaraan: \(t=0,1,\dots,6\) jam; \(v=10,40,50,55,35,30,25\) km/jam. Dengan Jumlah Riemann Kiri \(n=3\): (a) \(\Delta t\) (b) taksiran jarak.`,
          raw`Selang \([0,6]\), \(n=3\).`, raw`\(\Delta t\), jarak.`,
          raw`\(\Delta t=\frac{6-0}3=2\). Titik kiri 0, 2, 4: \(2(10+50+35)=190\) km.`,
          raw`(a) \(\Delta t=2\); (b) 190 km`)
      ]},
      { name: "Bagian A – Tipe ■", items: [
        P("A1–A5", raw`(1) \(\int_1^3p=5\), \(\int_3^7p=4\), \(\int_3^7q=3\): hitung \(\int_1^7p\) dan \(\int_3^7(p+q)\). (2) \(h(x)=\log_6(2x)\): \(h(a)=1\Rightarrow a?\); \(h(b)=7\Rightarrow h(2b^2)?\) (3) Kawat 7 cm, \(\delta=3x\): \(b\) dan \(g\). (4) \(G(x)=\int_x^1\sqrt{t^4+8}dt\): \(G(1),G'(1)\). (5) Data kecepatan sama, Jumlah Riemann <b>Kanan</b> \(n=3\).`,
          raw`Sama seperti Tipe ▲ dengan angka berbeda.`, raw`Semua isian.`,
          raw`<ol><li>\(\int_1^7p=5+4=9\); \(\int_3^7(p+q)=4+3=7\).</li><li>\(2a=6\Rightarrow a=3\); \(h(2b^2)=\log_6(4b^2)=2\log_6(2b)=14\).</li><li>\(M=\int_0^7x\cdot3x\,dx\): \(b=7\), \(g(x)=3x^2\).</li><li>\(G(1)=0\); \(G'(x)=-\sqrt{x^4+8}\), \(G'(1)=-3\).</li><li>\(\Delta t=2\); titik kanan 2, 4, 6: \(2(50+35+25)=220\) km.</li></ol>`,
          raw`9; 7 | 3; 14 | 7; \(3x^2\) | 0; \(-3\) | 2; 220`)
      ]},
      { name: "Bagian B", items: [
        P("B1", raw`Hitunglah \(\displaystyle\int_0^36x\sqrt{x^2+16}\,dx\).`,
          raw`Substitusi \(u=x^2+16\).`, raw`Nilai integral.`,
          raw`\(du=2x\,dx\); \(x=0\to16\), \(x=3\to25\): \(\int_{16}^{25}3\sqrt u\,du=2u^{3/2}\Big|_{16}^{25}=2(125-64)=122\).`,
          raw`Nilainya 122`),
        P("B2", raw`Jika \(y=e^{2x}+\ln(x+1)\), tentukan \(y'(1)\).`,
          raw`\(y=e^{2x}+\ln(x+1)\).`, raw`\(y'(1)\).`,
          raw`\(y'=2e^{2x}+\frac1{x+1}\), \(y'(1)=2e^2+\frac12\).`,
          raw`\(y'(1)=2e^2+\frac12\)`),
        P("B3", raw`Tentukan solusi PD \(\frac{dy}{dx}=\frac{10x^4}{3y^2}\) dengan \(y(1)=1\).`,
          raw`PD terpisahkan.`, raw`\(y(x)\).`,
          raw`\(\int3y^2dy=\int10x^4dx\Rightarrow y^3=2x^5+C\). \(1=2+C\Rightarrow C=-1\).`,
          raw`\(y=\sqrt[3]{2x^5-1}\)`),
        P("B4", raw`\(f(x)=a+b\tan^{-1}x\). Tentukan \(a\) dan \(b\) agar grafik melalui \(P(0,5)\) dan garis singgung di \(P\) adalah \(x-2y+10=0\).`,
          raw`Gradien garis \(x-2y+10=0\) adalah \(\frac12\).`, raw`\(a,b\).`,
          raw`\(f(0)=a=5\). \(f'(x)=\frac b{1+x^2}\), \(f'(0)=b=\frac12\).`,
          raw`\(a=5\) dan \(b=\frac12\)`),
        P("B5", raw`Tali tambang (berat jenis 15 N/m) menarik benda 1000 N dari dasar sumur sedalam 20 m. Tentukan integral kerja untuk menarik benda sampai kedalaman 10 m dari permukaan (tidak perlu dihitung).`,
          raw`Posisi benda \(y\), permukaan \(y=0\), dasar \(y=-20\); panjang tali tergantung \(=-y\).`, raw`Integral kerja.`,
          raw`Saat benda di \(y\), gaya angkat \(=1000+15(0-y)=1000-15y\). \(\Delta W\approx(1000-15y)\Delta y\): \[W=\int_{-20}^{-10}(1000-15y)\,dy\qquad\left(\text{setara: }\int_0^{10}\big(1000+15(20-y)\big)dy\right).\] (Nilainya \(10000+2250=12250\) J.)`,
          raw`\(W=\displaystyle\int_{-20}^{-10}(1000-15y)\,dy\)`),
        P("B6", raw`Tentukan nilai rata-rata \(f(x)=3x+\sin^7(2x+1)\) pada \([-2,1]\).`,
          raw`\(f_{\text{rata}}=\frac1{b-a}\int_a^bf\).`, raw`Nilai rata-rata.`,
          raw`\(u=2x+1\): \(\int_{-2}^1\sin^7(2x+1)dx=\frac12\int_{-3}^3\sin^7u\,du=0\) (ganjil). Jadi rata-rata \(=\frac13\int_{-2}^13x\,dx=\frac12x^2\Big|_{-2}^1=\frac12-2=-\frac32\).`,
          raw`Nilai rata-ratanya \(-\frac32\)`)
      ]},
      { name: "Bagian C", items: [
        P("C1", raw`\(R\) dibatasi sumbu-\(y\), garis \(y=2x+1\), dan parabola \(y=x^2+1\). (a) Titik potong garis dan parabola. (b) Luas \(R\). (c) Volume putar \(R\) mengelilingi \(x=-1\).`,
          raw`Garis di atas parabola pada \([0,2]\).`, raw`Titik potong, luas, volume.`,
          raw`(a) \(x^2+1=2x+1\Rightarrow x(x-2)=0\): titik \((0,1)\) dan \((2,5)\).<br>(b) \(L=\int_0^2(2x-x^2)dx=4-\frac83=\frac43\).<br>(c) Kulit tabung, jari-jari \(x+1\): \(V=2\pi\int_0^2(x+1)(2x-x^2)dx=2\pi\int_0^2(-x^3+x^2+2x)dx=2\pi\left(-4+\frac83+4\right)=\frac{16\pi}3\).`,
          raw`(a) \((0,1),(2,5)\); (b) \(\frac43\); (c) \(\frac{16\pi}3\)`),
        P("C2", raw`Tangki berkapasitas 1000 L, mula-mula 400 L larutan berisi 48 kg garam. Masuk larutan \(\frac1{25}\) kg/L dengan laju 30 L/menit; keluar 20 L/menit (teraduk sempurna). (a) Volume pada saat \(t\), \(0\le t\le60\). (b) PD untuk \(y\) dan nilai awal. (c) Kapan aliran harus dihentikan agar konsentrasi tepat \(\frac1{20}\) kg/L?`,
          raw`\(V(0)=400\), \(y(0)=48\).`, raw`\(V(t)\), PD, waktu \(t\).`,
          raw`(a) \(V(t)=400+10t\).<br>(b) Masuk \(30\cdot\frac1{25}=\frac65\) kg/mnt, keluar \(\frac{20y}{400+10t}=\frac{2y}{t+40}\): \(\frac{dy}{dt}+\frac2{t+40}y=\frac65\), \(y(0)=48\).<br>(c) Faktor integrasi \((t+40)^2\): \((t+40)^2y=\frac25(t+40)^3+C\); \(48\cdot1600=\frac25\cdot64000+C\Rightarrow C=51200\). \(y=\frac25(t+40)+\frac{51200}{(t+40)^2}\). Syarat \(y=\frac V{20}=\frac{t+40}2\): \[\frac{51200}{(t+40)^2}=\frac{t+40}{10}\Rightarrow(t+40)^3=512000=80^3\Rightarrow t=40.\] (Saat itu \(V=800\le1000\), masih valid.)`,
          raw`(a) \(V=400+10t\); (b) \(y'+\frac{2y}{t+40}=\frac65\), \(y(0)=48\); (c) dihentikan pada \(t=40\) menit`)
      ]}
    ]
  });
  R.push({
    id: "2023s1", title: "UAS 2023/2024 Sesi 1", info: "Kamis, 7 Desember 2023. Bagian A punya dua tipe (■ dan ▲). Pernyataan soal disusun ulang dari pembahasan resmi.",
    parts: [
      { name: "Bagian A – Tipe ■", items: [
        P("A1", raw`Diketahui \(f'(x)=x^2+8x\). Tentukan (a) selang \(f\) monoton turun, (b) selang \(f\) cekung ke bawah.`,
          raw`\(f'(x)=x(x+8)\), \(f''(x)=2x+8\).`, raw`Selang turun dan cekung ke bawah.`,
          raw`Tanda \(f'\): \(+\) pada \((-\infty,-8)\), \(-\) pada \((-8,0)\), \(+\) pada \((0,\infty)\). Tanda \(f''\): \(-\) untuk \(x<-4\), \(+\) untuk \(x>-4\).`,
          raw`(a) turun pada \((-8,0)\); (b) cekung ke bawah pada \((-\infty,-4)\)`),
        P("A2", raw`Grafik \(f\): setengah lingkaran atas berjari-jari 1 pada \([-1,1]\); garis dari \((1,0)\) ke \((2,-2)\), lalu ke \((4,2)\), kemudian konstan \(y=2\). Hitung (a) \(\int_{-1}^1f\), (b) \(\int_1^5f\).`,
          raw`Grafik di atas; integral tentu = luas bertanda.`, raw`Dua integral.`,
          raw`(a) Setengah lingkaran: \(\frac12\pi(1)^2=\frac\pi2\). (b) \([1,3]\): segitiga di bawah sumbu, alas 2 tinggi 2 \(\to-2\). \([3,5]\): trapesium (segitiga \([3,4]\) luas 1 + persegi panjang \([4,5]\) luas 2) \(\to3\). Total 1.`,
          raw`(a) \(\frac\pi2\); (b) 1`),
        P("A3", raw`\(\int_1^xf(t)dt=2x^3+C\). Tentukan \(f(x)\) dan \(C\).`,
          raw`Identitas berlaku untuk semua \(x\).`, raw`\(f,C\).`,
          raw`TDK I: \(f(x)=6x^2\). Di \(x=1\): \(0=2+C\Rightarrow C=-2\).`,
          raw`\(f(x)=6x^2\), \(C=-2\)`),
        P("A4", raw`Data: \(x=2,3,4,5,6,7,8\); \(g(x)=3,4,5,5,7,3,2\). Hampiri \(\int_2^8g\) dengan Jumlah Riemann Kanan \(n=3\): (a) \(\Delta x\), (b) nilai hampiran.`,
          raw`\(a=2,b=8,n=3\).`, raw`\(\Delta x\), \(R_3\).`,
          raw`\(\Delta x=2\); titik kanan 4, 6, 8: \(R_3=2(5+7+2)=28\).`,
          raw`(a) 2; (b) 28`),
        P("A5", raw`Zat radioaktif 12 gram, waktu paruh 500 tahun. Tentukan massa setelah (a) 500 tahun, (b) 250 tahun.`,
          raw`\(y=Ae^{kt}\), \(y(0)=12\), \(y(t+500)=\frac12y(t)\).`, raw`\(y(500)\), \(y(250)\).`,
          raw`\(e^{500k}=\frac12\Rightarrow k=-\frac{\ln2}{500}\); \(y=12\cdot2^{-t/500}\). \(y(500)=6\), \(y(250)=\frac{12}{\sqrt2}=6\sqrt2\).`,
          raw`(a) 6 gram; (b) \(6\sqrt2\) gram`)
      ]},
      { name: "Bagian A – Tipe ▲", items: [
        P("A1–A5", raw`(1) \(f'(x)=6x-x^2\): selang naik dan cekung ke atas. (2) Setengah lingkaran jari-jari 2 pada \([-2,2]\), garis \((2,0)\to(3,-1)\to(5,1)\), lalu konstan 1: \(\int_{-2}^2f\), \(\int_2^6f\). (3) \(\int_1^xf=3x^3+C\). (4) Data sama, Jumlah Riemann <b>Kiri</b> \(n=3\). (5) 10 gram, waktu paruh 600 tahun: massa setelah 600 dan 300 tahun.`,
          raw`Data di atas.`, raw`Semua isian.`,
          raw`<ol><li>\(f'=x(6-x)>0\) pada \((0,6)\); \(f''=6-2x>0\) pada \((-\infty,3)\).</li><li>\(\frac12\pi\cdot2^2=2\pi\); \(\int_2^6f=-\frac{2\cdot1}2+\frac{2+1}2\cdot1=-1+\frac32=\frac12\).</li><li>\(f(x)=9x^2\), \(C=-3\).</li><li>\(\Delta x=2\); titik kiri 2, 4, 6: \(2(3+5+7)=30\).</li><li>\(y=10\cdot2^{-t/600}\): \(y(600)=5\), \(y(300)=5\sqrt2\).</li></ol>`,
          raw`naik \((0,6)\), cekung atas \((-\infty,3)\) | \(2\pi\); \(\frac12\) | \(9x^2\); \(-3\) | 2; 30 | 5 g; \(5\sqrt2\) g`)
      ]},
      { name: "Bagian B", items: [
        P("B1", raw`Tentukan solusi umum PD \(\frac{dy}{dx}=\frac{4x^3}{y^2}\).`,
          raw`PD terpisahkan.`, raw`Solusi umum.`,
          raw`\(\int y^2dy=\int4x^3dx\Rightarrow\frac{y^3}3=x^4+C_1\Rightarrow y^3=3x^4+C\).`,
          raw`\(y=\sqrt[3]{3x^4+C}\)`),
        P("B2", raw`Hitung \(\int_0^23x^2\sqrt{x^3+1}\,dx\).`,
          raw`\(u=x^3+1\), \(du=3x^2dx\); batas \(1\to9\).`, raw`Nilai integral.`,
          raw`\(\int_1^9\sqrt u\,du=\frac23u^{3/2}\Big|_1^9=\frac23(27-1)=\frac{52}3\).`,
          raw`Nilainya \(\frac{52}3\)`),
        P("B3", raw`Tentukan nilai rata-rata \(f(x)=\cos(2x)\) pada \(I=[-\frac\pi2,\frac\pi2]\) dan semua \(c\in I\) yang memenuhi Teorema Nilai Rata-rata untuk integral.`,
          raw`\(f\) kontinu dan genap.`, raw`\(f_{\text{rata}}\) dan \(c\).`,
          raw`\(f_{\text{rata}}=\frac1\pi\int_{-\pi/2}^{\pi/2}\cos2x\,dx=\frac1\pi\cdot\frac12\sin2x\Big|_{-\pi/2}^{\pi/2}=0\). \(\cos2c=0\Rightarrow2c=\frac\pi2+k\pi\Rightarrow c=\frac\pi4+\frac{k\pi}2\); di \(I\): \(c=\pm\frac\pi4\).`,
          raw`\(f_{\text{rata}}=0\), dan \(c=-\frac\pi4\) atau \(c=\frac\pi4\)`),
        P("B4", raw`\(f(x)=3x+\ln x\) (\(x>0\)) memiliki invers. Tentukan \((f^{-1})'(3)\).`,
          raw`\(f'(x)=3+\frac1x>0\).`, raw`\((f^{-1})'(3)\).`,
          raw`\(f(x)=3\iff x=1\) (karena \(3\cdot1+\ln1=3\)). \((f^{-1})'(3)=\frac1{f'(1)}=\frac14\).`,
          raw`\((f^{-1})'(3)=\frac14\)`),
        P("B5", raw`\(f(x)=e^{2x-4}+\log_3x\). Tentukan \(f'(2)\).`,
          raw`\(\frac{d}{dx}\log_3x=\frac1{x\ln3}\).`, raw`\(f'(2)\).`,
          raw`\(f'(x)=2e^{2x-4}+\frac1{x\ln3}\), \(f'(2)=2+\frac1{2\ln3}\).`,
          raw`\(f'(2)=2+\dfrac1{2\ln3}\)`),
        P("B6", raw`Tangki tabung (jari-jari 1 m, tinggi 3 m) berisi air setinggi 2 m (berat jenis \(10^4\) N/m³). Air dipompa hingga ketinggian 4 m dari dasar (1 m di atas tangki). Hitung kerjanya.`,
          raw`Irisan pada ketinggian \(x\): \(\Delta V=\pi\Delta x\), jarak angkat \(4-x\), \(0\le x\le2\).`, raw`Kerja \(W\).`,
          raw`\(\Delta W\approx10^4\pi(4-x)\Delta x\). \(W=10^4\pi\int_0^2(4-x)dx=10^4\pi(8-2)=60000\pi\) J.`,
          raw`\(W=60000\pi\) Joule`)
      ]},
      { name: "Bagian C", items: [
        P("C1", raw`\(R\) daerah di kuadran I dibatasi \(y=3x^2\) dan \(y=3x\). (a) Sketsa \(R\). (b) Luas \(R\). (c) Untuk \(a<0\), jika \(R\) diputar terhadap \(x=a\) menghasilkan volume \(\frac{5\pi}2\), tentukan \(a\).`,
          raw`Titik potong \((0,0)\) dan \((1,3)\); garis di atas parabola.`, raw`Sketsa, luas, \(a\).`,
          raw`(a) Daerah tipis antara garis \(y=3x\) (atas) dan parabola \(y=3x^2\) (bawah) dari \((0,0)\) ke \((1,3)\).<br>(b) \(L=\int_0^1(3x-3x^2)dx=\frac32-1=\frac12\).<br>(c) Metode kulit tabung: irisan tegak pada posisi \(x\) berjarak \(x-a\) dari sumbu putar (karena \(a<0\le x\)), tinggi \(3x-3x^2\). Maka \(V=2\pi\int_0^1(x-a)(3x-3x^2)dx\), sehingga \[V=6\pi\left[\int_0^1x(x-x^2)dx-a\int_0^1(x-x^2)dx\right]=6\pi\left[\tfrac1{12}-\tfrac a6\right]=\frac\pi2(1-2a).\] \(\frac\pi2(1-2a)=\frac{5\pi}2\Rightarrow1-2a=5\Rightarrow a=-2\).`,
          raw`(b) \(\frac12\); (c) \(a=-2\)`),
        P("C2", raw`Budi membuat limas persegi dari karton persegi bersisi \(\sqrt2\) m: alas limas persegi bersisi \(2x\) di tengah, empat sisi tegak berupa segitiga yang puncaknya di titik-titik sudut karton (lihat jaring-jaring). (a) Nyatakan tinggi limas dalam \(x\). (b) Tentukan tinggi limas jika sisi alasnya 0,36 m. (c) Tentukan volume maksimum limas.`,
          raw`Diagonal karton \(=\sqrt{2+2}=2\); dari pusat ke sudut karton \(=1\). \(AB=x\) (setengah sisi alas), \(BC\) = tinggi segitiga sisi, \(AB+BC=1\).`, raw`\(h(x)\), \(h\) saat \(2x=0{,}36\), \(V_{\max}\).`,
          raw`(a) \(BC=1-x\); tinggi limas \(h=\sqrt{BC^2-AB^2}=\sqrt{(1-x)^2-x^2}=\sqrt{1-2x}\).<br>(b) \(2x=0{,}36\): \(h=\sqrt{1-0{,}36}=0{,}8\) m.<br>(c) \(V(x)=\frac13(2x)^2h=\frac43x^2\sqrt{1-2x}\), \(0\lt x<\frac12\). \[V'(x)=\frac83x\sqrt{1-2x}-\frac{4x^2}{3\sqrt{1-2x}}=\frac{4x(2-5x)}{3\sqrt{1-2x}}.\] Titik stasioner di \((0,\frac12)\): \(x=\frac25\). \(V'>0\) pada \((0,\frac25)\), \(V'<0\) pada \((\frac25,\frac12)\) → maksimum. \[V\left(\tfrac25\right)=\frac43\cdot\frac4{25}\sqrt{\tfrac15}=\frac{16}{75\sqrt5}=\frac{16\sqrt5}{375}\approx0{,}0954\text{ m}^3.\]`,
          raw`(a) \(h=\sqrt{1-2x}\); (b) 0,8 m; (c) \(V_{\max}=\frac{16}{75\sqrt5}\) m³ (sisi alas 0,8 m)`,
          { k: raw`Satuan volume adalah m³ (bukan cm³ seperti tertulis di pembahasan sumber).` })
      ]}
    ]
  });
  R.push({
    id: "2023s2", title: "UAS 2023/2024 Sesi 2", info: "Kamis, 7 Desember 2023. Bagian A punya dua tipe (▽ dan ◯).",
    parts: [
      { name: "Bagian A – Tipe ▽", items: [
        P("A1", raw`\(f(x)=6x^2\). (a) Antiturunan \(F\). (b) Jika \(F(1)=4\), tentukan \(F(0)\).`,
          raw`\(f=6x^2\), \(F(1)=4\).`, raw`\(F\), \(F(0)\).`,
          raw`\(F=2x^3+C\); \(2+C=4\Rightarrow C=2\); \(F(0)=2\).`,
          raw`(a) \(F=2x^3+C\); (b) \(F(0)=2\)`),
        P("A2", raw`\(f\) kontinu pada \([1,5]\), \(F'=f\), \(F(1)=3\), \(F(5)=11\). Hitung \(\int_0^26x\,f(x^2+1)\,dx\).`,
          raw`\(u=x^2+1\), \(du=2x\,dx\); batas \(1\to5\).`, raw`Nilai integral.`,
          raw`\(\int_1^5f(u)\cdot3\,du=3[F(5)-F(1)]=3(8)=24\).`,
          raw`Nilainya 24`),
        P("A3", raw`\(f\) genap, \(\int_0^8f=24\). (a) Nilai rata-rata \(f\) pada \([0,8]\). (b) \(\int_{-8}^8f\).`,
          raw`\(f\) genap.`, raw`Rata-rata dan integral simetris.`,
          raw`(a) \(\frac{24}8=3\). (b) \(2\cdot24=48\).`,
          raw`(a) 3; (b) 48`),
        P("A4", raw`\(f(x)=\ln(4x-3)\). (a) \(f'(1)\) (b) \(f^{-1}(0)\).`,
          raw`\(f'(x)=\frac4{4x-3}\).`, raw`\(f'(1)\), \(f^{-1}(0)\).`,
          raw`(a) \(f'(1)=\frac41=4\). (b) \(\ln(4y-3)=0\Rightarrow4y-3=1\Rightarrow y=1\).`,
          raw`(a) 4; (b) 1`),
        P("A5", raw`\(2^a=3\) dan \(2^b=6\). (a) \(2^{2a-b}\) (b) \(\int_1^22^x\,dx\).`,
          raw`Sifat eksponen; \(\int a^xdx=\frac{a^x}{\ln a}\).`, raw`(a), (b).`,
          raw`(a) \(\frac{(2^a)^2}{2^b}=\frac96=\frac32\). (b) \(\frac{2^x}{\ln2}\Big|_1^2=\frac{4-2}{\ln2}=\frac2{\ln2}\).`,
          raw`(a) \(\frac32\); (b) \(\frac2{\ln2}\)`)
      ]},
      { name: "Bagian A – Tipe ◯", items: [
        P("A1–A5", raw`(1) \(f=9x^2\), \(F(1)=6\): \(F\) dan \(F(0)\). (2) \(f\) kontinu pada \([2,11]\), \(F(2)=2\), \(F(11)=9\): hitung \(\int_0^38x\,f(x^2+2)dx\). (3) \(f\) genap, \(\int_0^6f=12\): rata-rata pada \([0,6]\) dan \(\int_{-6}^6f\). (4) \(f=\ln(3x-5)\): \(f'(2)\), \(f^{-1}(0)\). (5) \(3^a=5\), \(3^b=10\): \(3^{2a-b}\) dan \(\int_1^23^xdx\).`,
          raw`Data di atas.`, raw`Semua isian.`,
          raw`<ol><li>\(F=3x^3+C\), \(3+C=6\Rightarrow C=3\), \(F(0)=3\).</li><li>\(u=x^2+2\), \(du=2x\,dx\), batas \(2\to11\): \(\int_2^{11}4f(u)du=4(9-2)=28\).</li><li>Rata-rata \(\frac{12}6=2\); \(\int_{-6}^6f=24\).</li><li>\(f'(x)=\frac3{3x-5}\), \(f'(2)=\frac31=3\); \(\ln(3y-5)=0\Rightarrow y=2\).</li><li>\(3^{2a-b}=\frac{25}{10}=\frac52\); \(\int_1^23^x=\frac{9-3}{\ln3}=\frac6{\ln3}\).</li></ol>`,
          raw`\(3x^3+C\), 3 | 28 | 2; 24 | 3; 2 | \(\frac52\); \(\frac6{\ln3}\)`,
          { k: raw`Pembahasan sumber menulis \(f'(2)=1\); yang benar \(f'(2)=\frac3{3(2)-5}=3\).` })
      ]},
      { name: "Bagian B", items: [
        P("B1", raw`Tentukan nilai ekstrem global \(f(x)=x^3-6x^2+1\) pada \([-1,1]\).`,
          raw`\(f'(x)=3x(x-4)\).`, raw`Maks dan min global.`,
          raw`Titik kritis: ujung \(-1,1\); stasioner \(x=0\) (\(x=4\) di luar selang); tidak ada titik singular. \(f(-1)=-6\), \(f(0)=1\), \(f(1)=-4\).`,
          raw`Maksimum global 1 (di \(x=0\)), minimum global \(-6\) (di \(x=-1\))`),
        P("B2", raw`\(f\) kontinu, \(\int_1^5f=6\), \(\int_3^5f=-2\). Hitung \(\int_1^3(3f(x)+2)dx\).`,
          raw`\(\int_1^3f=\int_1^5f-\int_3^5f=8\).`, raw`Nilai integral.`,
          raw`\(3\cdot8+2\cdot(3-1)=24+4=28\).`,
          raw`Nilainya 28`,
          { k: raw`Pembahasan sumber menulis \(3[6+(-2)]=12\); padahal \(\int_1^3f=\int_1^5f+\int_5^3f=6-(-2)=8\), sehingga hasil benar 28.` }),
        P("B3", raw`\(g(x)=\int_0^{x^2}\sqrt{t^2+3}\,dt\). Tentukan \(g'(1)\).`,
          raw`Batas atas \(x^2\).`, raw`\(g'(1)\).`,
          raw`\(g'(x)=\sqrt{x^4+3}\cdot2x\), \(g'(1)=2\cdot2=4\).`,
          raw`\(g'(1)=4\)`),
        P("B4", raw`\(f(x)=\frac{15}x\). Hampiri \(\int_1^3f\) dengan metode trapesium \(n=4\).`,
          raw`\(h=\frac12\), titik \(1,\frac32,2,\frac52,3\).`, raw`\(T_4\).`,
          raw`\(T_4=\frac14[15+2(10)+2(7{,}5)+2(6)+5]=\frac14(67)=\frac{67}4=16{,}75\).`,
          raw`\(T_4=\frac{67}4\)`),
        P("B5", raw`Daerah dibatasi \(y=2-x\) dan \(y=4-x^2\) diputar terhadap sumbu-\(x\). Nyatakan volumenya sebagai integral.`,
          raw`Titik potong \(x^2-x-2=0\Rightarrow x=-1,2\); pada \([-1,2]\): \(4-x^2\ge2-x\ge0\).`, raw`Integral volume.`,
          raw`Metode cincin: \(V=\pi\int_{-1}^2\left[(4-x^2)^2-(2-x)^2\right]dx\). (Jika dihitung: \(\pi\int_{-1}^2(12+4x-9x^2+x^4)dx=\frac{108\pi}5\).)`,
          raw`\(V=\pi\displaystyle\int_{-1}^2\left[(4-x^2)^2-(2-x)^2\right]dx\)`),
        P("B6", raw`Penduduk tumbuh eksponensial: 2 juta (2003), 6 juta (2023). Kapan menjadi 10 juta?`,
          raw`\(y=2e^{kt}\), \(y(20)=6\).`, raw`\(t\) saat \(y=10\).`,
          raw`\(e^{20k}=3\Rightarrow k=\frac{\ln3}{20}\). \(e^{kt}=5\Rightarrow t=\frac{20\ln5}{\ln3}\approx29{,}3\) tahun.`,
          raw`Sekitar \(\frac{20\ln5}{\ln3}\approx29{,}3\) tahun setelah 2003 (± tahun 2032)`)
      ]},
      { name: "Bagian C", items: [
        P("C1", raw`\(f(x)=x^4-2x^3+1\). (a) Selang kemonotonan dan kecekungan. (b) Ekstrem lokal. (c) Sketsa grafik.`,
          raw`\(f'=4x^3-6x^2=2x^2(2x-3)\), \(f''=12x^2-12x=12x(x-1)\).`, raw`(a), (b), (c).`,
          raw`(a) \(f'<0\) pada \((-\infty,0)\cup(0,\frac32)\), \(f'>0\) pada \((\frac32,\infty)\): turun pada \((-\infty,\frac32]\), naik pada \([\frac32,\infty)\). \(f''>0\) pada \((-\infty,0)\cup(1,\infty)\) (cekung atas), \(f''<0\) pada \((0,1)\) (cekung bawah). Titik belok \((0,1)\) dan \((1,0)\).<br>(b) Minimum lokal di \(x=\frac32\): \(f(\frac32)=\frac{81}{16}-\frac{27}4+1=-\frac{11}{16}\). \(x=0\) bukan ekstrem (tanda \(f'\) tidak berubah).<br>(c) Grafik turun dari kiri (cekung atas), mendatar di \((0,1)\) (garis singgung horizontal & titik belok), turun cekung bawah hingga \((1,0)\), lalu cekung atas menuju minimum \((\frac32,-\frac{11}{16})\), kemudian naik.`,
          raw`turun \((-\infty,\frac32)\), naik \((\frac32,\infty)\); cekung atas \((-\infty,0)\cup(1,\infty)\), cekung bawah \((0,1)\); minimum lokal \(-\frac{11}{16}\) di \(x=\frac32\)`),
        P("C2", raw`Tangki di atas tanah, panjang 6 m, penampang tegak berupa daerah \(R\) antara \(y=x^2\) dan \(y=4\). Tangki penuh air (berat jenis \(10^4\) N/m³) dipompa hingga 5 m dari tanah. (a) Volume air. (b) Taksiran volume irisan horizontal. (c) Kerja memompa.`,
          raw`Lebar pada ketinggian \(y\): \(2\sqrt y\); jarak angkat \(5-y\).`, raw`\(V,\Delta V,W\).`,
          raw`(a) Luas \(R=\int_0^42\sqrt y\,dy=\frac43\cdot8=\frac{32}3\); \(V=6\cdot\frac{32}3=64\) m³.<br>(b) \(\Delta V\approx6\cdot2\sqrt y\,\Delta y=12\sqrt y\,\Delta y\).<br>(c) \[W=12\cdot10^4\int_0^4(5-y)\sqrt y\,dy=12\cdot10^4\left[\tfrac{10}3y^{3/2}-\tfrac25y^{5/2}\right]_0^4=12\cdot10^4\left(\tfrac{80}3-\tfrac{64}5\right)=12\cdot10^4\cdot\tfrac{208}{15}=1\,664\,000\text{ J}.\]`,
          raw`(a) 64 m³; (b) \(12\sqrt y\,\Delta y\); (c) \(W=1{,}664\times10^6\) J`)
      ]}
    ]
  });
})(window.ARSIP);
