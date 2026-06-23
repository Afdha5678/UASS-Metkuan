const quizData = [
    // --- TEORI & PENJELASAN (1 - 10) ---
    {
        id: 1,
        question: "Jelaskan langkah-langkah dalam Principal Component Analysis (PCA) hingga terbentuknya visualisasi Biplot! Sertakan rumus nilai eigen dan vektor eigen.",
        formula: "Persamaan Karakteristik: det(R - λI) = 0 atau det(Σ - λI) = 0\nKomponen Utama (PC) = e_1 X_1 + e_2 X_2 + ... + e_p X_p",
        algorithm: "1. Standardisasi data.\n2. Hitung Matriks Korelasi.\n3. Cari Nilai Eigen (λ) dan Vektor Eigen.\n4. Pilih Komponen Utama (PC).\n5. Transformasikan ke skor PC dan Plot pada Biplot.",
        detail: "PCA mereduksi dimensi data (variabel yang saling berkorelasi) menjadi variabel baru yang ortogonal. Biplot menampilkan observasi (sebagai titik) dan variabel (sebagai garis/panah) pada koordinat dua dimensi (PC1 & PC2).",
        reference: "File: [!] metkuan 8-14.pdf, Topik: Materi 8-10 (PCA & Biplot)"
    },
    {
        id: 2,
        question: "Dalam analisis Biplot, bagaimana cara menginterpretasikan kedekatan antar observasi, korelasi antar variabel, dan nilai variabel pada suatu observasi?",
        formula: "Cos(θ) ≈ Korelasi (r)\nJarak Euclidean antar titik observasi menunjukkan kemiripan multivariat.",
        algorithm: "1. Jarak Titik: Titik berdekatan = karakteristik mirip.\n2. Sudut Panah: Sudut lancip (<90°) = korelasi positif. Sudut tegak lurus = tidak berkorelasi. Sudut tumpul = korelasi negatif.\n3. Proyeksi: Proyeksikan titik ke arah panah untuk melihat besaran nilai observasi.",
        detail: "Semakin panjang panah variabel pada Biplot, semakin besar keragaman variabel tersebut dalam data. Observasi yang ditarik lurus jauh ke arah panah menandakan nilainya tinggi di variabel tersebut.",
        reference: "File: [!] metkuan 8-14.pdf, Topik: Materi 8-10 (Interpretasi Biplot)"
    },
    {
        id: 3,
        question: "Jelaskan algoritma Agglomerative Hierarchical Clustering menggunakan metode Single Linkage dan Complete Linkage dalam pembentukan Dendrogram!",
        formula: "Single Linkage (Terdekat): d(A, B) = min {d(x, y)}\nComplete Linkage (Terjauh): d(A, B) = max {d(x, y)}",
        algorithm: "1. Mulai dengan N klaster tunggal.\n2. Hitung matriks jarak antar klaster.\n3. Gabungkan 2 klaster dengan jarak terdekat (berdasarkan Single/Complete).\n4. Update matriks jarak.\n5. Ulangi sampai menjadi 1 klaster, lalu potong Dendrogram pada gap terjauh.",
        detail: "Single linkage rentan membuat klaster memanjang (chaining), sementara Complete linkage lebih cenderung membentuk klaster yang sferis/bulat dan kompak.",
        reference: "File: [!] metkuan 8-14.pdf, Topik: Analisis Klaster (Dendrogram)"
    },
    {
        id: 4,
        question: "Bagaimana penerapan Analisis Klaster (Clustering) dalam bidang Agromaritim? Berikan satu contoh kasus!",
        formula: "Fungsi Objektif meminimumkan keragaman dalam kelompok (Intra-class) dan memaksimalkan antar kelompok (Inter-class).",
        algorithm: "Tahapan: Kumpulkan data spasial -> Standardisasi variabel (salinitas, klorofil, hasil tangkapan) -> Clustering (Hierarchical/K-Means) -> Buat zonasi penangkapan ikan.",
        detail: "Analisis klaster sangat penting di Agromaritim untuk pemetaan wilayah (Zoning). Wilayah dengan karakteristik oseanografi yang homogen dikelompokkan agar intervensi budidaya perikanan tepat sasaran.",
        reference: "File: Metode Kuantitatif (1).pdf, Topik: Aplikasi Klaster Agromaritim"
    },
    {
        id: 5,
        question: "Jelaskan perbedaan mendasar antara Linear Discriminant Analysis (LDA) dengan K-Nearest Neighbors (KNN) dalam klasifikasi!",
        formula: "LDA: Model probabilitas posterior P(G|X) berbasis Distribusi Normal.\nKNN: Berbasis pencarian jarak d(x, x_i) terkecil tanpa distribusi asumsi.",
        algorithm: "LDA (Parametrik): Estimasi matriks kovarians homogen, asumsikan normalitas, lalu buat batas linear antar kelas.\nKNN (Non-Parametrik): Hanya menghitung jarak data uji ke data latih, dan lakukan majority voting tanpa membentuk fungsi matematika global.",
        detail: "LDA berfokus pada separasi makro (garis potong lurus), KNN lebih mengandalkan pola mikro lokal yang sangat fleksibel. KNN rawan Curse of Dimensionality saat variabelnya sangat banyak.",
        reference: "File: [!] metkuan 8-14.pdf, Topik: Analisis Diskriminan vs KNN"
    },
    {
        id: 6,
        question: "Sebutkan asumsi-asumsi yang harus dipenuhi dalam Linear Discriminant Analysis (LDA)!",
        formula: "Fungsi Diskriminan Linear: D_k(x) = x^T Σ^(-1) μ_k - 0.5 μ_k^T Σ^(-1) μ_k + ln(P(k))",
        algorithm: "Asumsi LDA:\n1. Distribusi data harus Normal Multivariat.\n2. Matriks Kovarians antar setiap grup harus sama (Homoskedastisitas).\n3. Tidak ada autokorelasi (observasi independen).\n4. Tidak ada Multikolinearitas yang tinggi.",
        detail: "Jika matriks kovarians tidak sama antar kelas (pelanggaran asumsi), maka batas keputusannya akan melengkung (parabola/elips). Maka metode Quadratic Discriminant Analysis (QDA) lebih disarankan dibanding LDA.",
        reference: "File: [!] metkuan 8-14.pdf, Topik: Asumsi LDA"
    },
    {
        id: 7,
        question: "Jelaskan algoritma K-Means Clustering dan metode penentuan titik 'Elbow'!",
        formula: "Meminimalkan WCSS (Within-Cluster Sum of Squares) = Σ Σ ||x_i - μ_k||²",
        algorithm: "1. Tentukan K.\n2. Tempatkan K centroid acak.\n3. Assign setiap data ke centroid terdekat.\n4. Hitung ulang rata-rata anggota untuk update posisi centroid.\n5. Iterasi terus sampai centroid tidak bergeser.",
        detail: "Metode Elbow: Plot nilai K di sumbu X dan WCSS di sumbu Y. Garis akan turun tajam. Titik K di mana lengkungan patah seperti 'siku' (dan melandai setelahnya) adalah jumlah klaster optimal secara statistik.",
        reference: "File: [!] metkuan 8-14.pdf, Topik: Non-Hierarchical Clustering"
    },
    {
        id: 8,
        question: "Apa perbedaan utama Analisis Faktor (Factor Analysis) dan Principal Component Analysis (PCA)?",
        formula: "PCA: PC_i = w_1 X_1 + ... (Memadatkan X yang diamati).\nFactor Analysis: X_i = λ_1 F_1 + e_i (Variabel X dibentuk oleh Faktor Laten tersembunyi + Error).",
        algorithm: "Tujuan PCA: Reduksi data numerik murni tanpa berasumsi ada hubungan sebab akibat dari variabel tak kasat mata.\nTujuan Analisis Faktor: Mendeteksi struktur konstrak psikologis/biologis tersembunyi (misal 'Kecerdasan') yang mendasari sekumpulan indikator.",
        detail: "Analisis faktor selalu memiliki residual/error term spesifik per variabel. PCA mengasumsikan varians spesifik tidak ada (total varians). Faktor Analisis biasanya diikuti dengan rotasi (misal Varimax) agar interpretasi variabelnya lebih tegas.",
        reference: "File: [!] metkuan 8-14.pdf, Topik: PCA vs Analisis Faktor"
    },
    {
        id: 9,
        question: "Apa itu Multikolinearitas dalam regresi, dan mengapa itu buruk?",
        formula: "Tolerance = 1 - R²\nVariance Inflation Factor (VIF) = 1 / Tolerance",
        algorithm: "Cara Deteksi: Regresikan variabel bebas terhadap variabel bebas lainnya. Jika R² tinggi, nilai VIF akan besar (VIF > 10 indikasi bahaya).",
        detail: "Multikolinearitas adalah korelasi linier yang sangat kuat antar dua atau lebih variabel prediktor (X). Dampaknya: estimasi parameter menjadi tidak stabil, simpangan baku menggembung, dan uji Signifikansi (t-test) parsial kehilangan kekuatannya.",
        reference: "File: Metode Kuantitatif (1).pdf, Topik: Asumsi Regresi (VIF)"
    },
    {
        id: 10,
        question: "Apa perbedaan algoritma K-Means dan K-Medoids (PAM), terutama kaitannya dengan pencilan (Outlier)?",
        formula: "K-Means: Centroid adalah koordinat rata-rata (bisa melayang/bukan data aktual).\nK-Medoids: Medoid WAJIB berupa data observasi aktual dari dataset.",
        algorithm: "K-Medoids bekerja dengan memilih titik acak sebagai medoid, lalu secara iteratif 'menukar/swap' titik tersebut dengan observasi lain untuk melihat apakah total jarak absolutnya (cost) turun.",
        detail: "Karena K-Means menggunakan 'Rata-rata' yang sangat rentan ditarik oleh pencilan yang ekstrem nilainya, K-Means sering memutus klaster yang salah. K-Medoids yang menggunakan data konkret dengan jarak absolut lebih tahan banting (robust) terhadap pencilan.",
        reference: "File: [!] metkuan 8-14.pdf, Topik: K-Medoids Clustering"
    },

    // --- HITUNG-HITUNGAN MATEMATIS (11 - 40) ---
    {
        id: 11,
        question: "[Hitungan - PCA] Diketahui nilai observasi terstandarisasi X = [2.0, 1.0]. Jika matriks vektor eigen dari Principal Component 1 (e1) adalah [0.8, 0.6], hitunglah nilai skor PC1 observasi tersebut!",
        formula: "PC1_skor = e11*X1 + e12*X2",
        algorithm: "1. Lakukan perkalian antara nilai X dengan vektor bobot (loading).\n2. = (2.0 * 0.8) + (1.0 * 0.6)\n3. = 1.6 + 0.6\n4. PC1_skor = 2.2.",
        detail: "Titik koordinat data ini pada sumbu PC1 yang baru (sumbu X di grafik biplot) akan berada di angka 2.2. Semakin tinggi skornya, semakin besar karakteristik yang diwakili PC1 menonjol pada observasi tersebut.",
        reference: "File: [!] metkuan 8-14.pdf, Topik: Skor PC"
    },
    {
        id: 12,
        question: "[Hitungan - PCA Varians] Diberikan 3 variabel dengan 3 nilai eigen dari PCA berturut-turut: λ1 = 2.0, λ2 = 0.5, λ3 = 0.5. Berapa persentase kumulatif varians jika kita memotong pada λ > 1 (Kaiser Rule)?",
        formula: "Persentase PC_i = (λ_i / Jumlah Variabel) * 100%",
        algorithm: "1. Total variabel p = 3.\n2. Berdasarkan Kaiser Rule (λ > 1), kita hanya menahan PC1 (λ1 = 2.0).\n3. Hitung proporsi PC1 = (2.0 / 3) * 100%.\n4. Proporsi kumulatif = 66.67%.",
        detail: "Meskipun hanya dengan 1 komponen kita berhasil meringkas dimensi dari 3 menjadi 1, kita menanggung biaya hilangnya informasi sebesar sekitar 33.33%.",
        reference: "File: [!] metkuan 8-14.pdf, Topik: Kaiser Criterion"
    },
    {
        id: 13,
        question: "[Hitungan - Jarak Euclidean] Terdapat dua stasiun penangkapan ikan dengan kordinat S1 = (3, 4) dan S2 = (0, 0). Hitung Jarak Euclidean antar kedua stasiun tersebut!",
        formula: "d = √[ (X1 - X2)² + (Y1 - Y2)² ]",
        algorithm: "1. Selisih X: 3 - 0 = 3. Kuadrat = 9.\n2. Selisih Y: 4 - 0 = 4. Kuadrat = 16.\n3. Jumlah Kuadrat = 9 + 16 = 25.\n4. Jarak = √25 = 5.",
        detail: "Perhitungan Euclidean adalah perhitungan jarak diagonal lurus (Teorema Pythagoras). Ini adalah formula standar yang paling dasar untuk K-Means dan Hierarchical Clustering.",
        reference: "File: Metode Kuantitatif (1).pdf, Topik: Jarak Euclidean"
    },
    {
        id: 14,
        question: "[Hitungan - Jarak Manhattan] Jika stasiun yang sama S1(3,4) dan S2(0,0) diukur dengan Jarak Manhattan (City-Block), berapa nilai jaraknya?",
        formula: "d = |X1 - X2| + |Y1 - Y2|",
        algorithm: "1. Nilai mutlak selisih X = |3 - 0| = 3.\n2. Nilai mutlak selisih Y = |4 - 0| = 4.\n3. Total Jarak = 3 + 4 = 7.",
        detail: "Jarak Manhattan selalu lebih besar atau sama dengan jarak Euclidean. Manhattan mengukur jarak jika kita hanya bisa bergerak di sepanjang grid (sumbu x/y tegak lurus).",
        reference: "File: [!] metkuan 8-14.pdf, Topik: Jarak Manhattan"
    },
    {
        id: 15,
        question: "[Hitungan - Z-Score Standarisasi] Sebuah nilai klorofil laut adalah X = 12. Rata-rata populasi (Mean) = 10, dan Standar Deviasi = 0.5. Hitung nilai Z-Score nya!",
        formula: "Z = (X - μ) / σ",
        algorithm: "1. Selisih dengan rata-rata = 12 - 10 = 2.\n2. Bagi dengan standar deviasi = 2 / 0.5.\n3. Hasil Z = 4.0.",
        detail: "Z-score bernilai 4.0 berarti observasi ini berada 4 standar deviasi di atas nilai rata-rata. Biasanya nilai dengan |Z| > 3.0 sudah bisa dicurigai sebagai pencilan/outlier ekstrem.",
        reference: "File: Metode Kuantitatif (1).pdf, Topik: Standardisasi Data"
    },
    {
        id: 16,
        question: "[Hitungan - Min-Max Scaling] Lakukan normalisasi Min-Max untuk nilai kedalaman laut X = 30 meter. Diketahui batas pada dataset adalah nilai Min = 10 meter dan Max = 50 meter.",
        formula: "X_norm = (X - Min) / (Max - Min)",
        algorithm: "1. Kurangi X dengan Minimum: 30 - 10 = 20.\n2. Hitung rentang maksimal: Max - Min = 50 - 10 = 40.\n3. Hitung rasio: X_norm = 20 / 40 = 0.5.",
        detail: "Normalisasi ini mengubah skala data menjadi wajib ada di dalam interval [0, 1]. Sangat berguna di model Neural Network atau Algoritma Jarak agar tidak ada satuan yang mendominasi data (scale-invariant).",
        reference: "File: Metode Kuantitatif (1).pdf, Topik: Normalisasi"
    },
    {
        id: 17,
        question: "[Hitungan - Dendrogram Single Linkage] Jika d(A,B)=3, d(A,C)=8, d(B,C)=6. Jika klaster A dan B digabung (AB), hitung jarak (AB) ke C menggunakan Single Linkage!",
        formula: "d((AB), C) = min { d(A,C), d(B,C) }",
        algorithm: "1. Bandingkan d(A,C)=8 dan d(B,C)=6.\n2. Cari yang terkecil (min).\n3. Nilai terkecil = 6. Maka Jarak (AB) ke C = 6.",
        detail: "Single linkage (Tetangga Terdekat) memotong jarak menjadi sangat pendek, sehingga memicu rantai gabungan jika ada klaster lain yang dekat di suatu ujungnya.",
        reference: "File: [!] metkuan 8-14.pdf, Topik: Single Linkage"
    },
    {
        id: 18,
        question: "[Hitungan - Dendrogram Complete Linkage] Dengan data d(A,C)=8 dan d(B,C)=6. Jika A dan B digabung menjadi (AB), hitung jarak (AB) ke C menggunakan Complete Linkage!",
        formula: "d((AB), C) = max { d(A,C), d(B,C) }",
        algorithm: "1. Bandingkan d(A,C)=8 dan d(B,C)=6.\n2. Cari yang terbesar (max).\n3. Nilai terbesar = 8. Maka Jarak (AB) ke C = 8.",
        detail: "Complete linkage (Tetangga Terjauh) mengharuskan seluruh elemen tergabung pada tingkat ketidaksamaan yang lebih ketat/jauh, membuat bentuk klaster lebih membulat kompak.",
        reference: "File: [!] metkuan 8-14.pdf, Topik: Complete Linkage"
    },
    {
        id: 19,
        question: "[Hitungan - Dendrogram Average Linkage] Dengan matriks d(A,C)=8 dan d(B,C)=6. Jika A dan B digabung (AB), berapa jarak ke C jika menggunakan Average Linkage?",
        formula: "d((AB), C) = [ d(A,C) + d(B,C) ] / 2",
        algorithm: "1. Jumlahkan jarak dari setiap komponen di klaster pertama ke komponen klaster kedua: 8 + 6 = 14.\n2. Bagi dengan total pasangan (rata-rata): 14 / 2 = 7.\n3. Jarak Average = 7.",
        detail: "Average linkage seringkali menghasilkan keseimbangan yang lebih baik dibandingkan ekstremnya Single linkage maupun Complete linkage.",
        reference: "File: [!] metkuan 8-14.pdf, Topik: Average Linkage"
    },
    {
        id: 20,
        question: "[Hitungan - Update Centroid K-Means] Sebuah klaster ikan tuna memiliki observasi (Panjang, Berat): T1(10, 5), T2(12, 7), T3(14, 6). Hitung koordinat Centroid baru dari klaster ini!",
        formula: "Centroid(X, Y) = [ ΣX / n, ΣY / n ]",
        algorithm: "1. Rata-rata sumbu X (Panjang) = (10 + 12 + 14) / 3 = 36 / 3 = 12.\n2. Rata-rata sumbu Y (Berat) = (5 + 7 + 6) / 3 = 18 / 3 = 6.\n3. Centroid baru = (12, 6).",
        detail: "Pada iterasi algoritma berikutnya, semua perhitungan jarak data point ke klaster tersebut akan dihitung dari titik pusat massa baru (12, 6) ini.",
        reference: "File: [!] metkuan 8-14.pdf, Topik: Update Centroid K-Means"
    },
    {
        id: 21,
        question: "[Hitungan - Jarak Squared K-Means] Titik O(5, 5) akan dimasukkan ke 2 klaster. C1=(0,0) dan C2=(6,6). Tentukan O masuk klaster mana dengan membandingkan nilai jarak euclidean yang dikuadratkan!",
        formula: "Squared_Euclidean = (X - Cx)² + (Y - Cy)²",
        algorithm: "1. Jarak ke C1: (5-0)² + (5-0)² = 25 + 25 = 50.\n2. Jarak ke C2: (5-6)² + (5-6)² = (-1)² + (-1)² = 1 + 1 = 2.\n3. Bandingkan: 2 jauh lebih kecil dari 50, maka titik O masuk ke Klaster C2.",
        detail: "Dengan tidak melakukan akar kuadrat secara matematis, komputasi CPU algoritma K-Means berjalan jauh lebih cepat.",
        reference: "File: [!] metkuan 8-14.pdf, Topik: Jarak K-Means"
    },
    {
        id: 22,
        question: "[Hitungan - WCSS K-Means] Anggota klaster C(Rata-rata=4) hanya dua bilangan di dimensi 1D: X1=2 dan X2=6. Hitung Within-Cluster Sum of Squares (WCSS) nya!",
        formula: "WCSS = Σ (Xi - Centroid)²",
        algorithm: "1. Deviasi X1 = 2 - 4 = -2. Kuadrat = 4.\n2. Deviasi X2 = 6 - 4 = 2. Kuadrat = 4.\n3. WCSS = 4 + 4 = 8.",
        detail: "Fungsi utama K-Means adalah iterasi meminimumkan total sum of squares residual ini di dalam klaster, agar varians internal minimal (sangat padat).",
        reference: "File: [!] metkuan 8-14.pdf, Topik: WCSS"
    },
    {
        id: 23,
        question: "[Hitungan - K-Medoids Cost] Sebuah klaster berisi titik A(0), B(3), C(4) di sumbu X. Jika Medoid adalah titik B, hitung Total Cost Jarak Manhattan!",
        formula: "Cost(Medoid_m) = Σ |Xi - X_m|",
        algorithm: "1. Jarak A(0) ke Medoid B(3): |0 - 3| = 3.\n2. Jarak C(4) ke Medoid B(3): |4 - 3| = 1.\n3. Total Cost = 3 + 1 = 4.",
        detail: "Jika kita ganti medoid menjadi A, costnya menjadi |3-0| + |4-0| = 3 + 4 = 7. Algoritma akan tetap mempertahankan B sebagai Medoid karena 4 < 7.",
        reference: "File: [!] metkuan 8-14.pdf, Topik: K-Medoids Cost"
    },
    {
        id: 24,
        question: "[Hitungan - KNN Voting] Algoritma KNN dengan K=3 menemukan 3 data uji terdekat (D1, D2, D3). Labelnya berturut-turut: Positif, Negatif, Positif. Apa prediksi untuk data uji tersebut?",
        formula: "Prediksi = Mayoritas Label dari K-tetangga",
        algorithm: "1. Hitung suara Positif = 2.\n2. Hitung suara Negatif = 1.\n3. Mayoritas adalah Positif (2 > 1).",
        detail: "Mayoritas mutlak selalu dicapai jika K adalah bilangan ganjil (menghindari hasil 'Seri').",
        reference: "File: [!] metkuan 8-14.pdf, Topik: K-Nearest Neighbors"
    },
    {
        id: 25,
        question: "[Hitungan - Distance-Weighted KNN] Tiga tetangga terdekat berlabel Positif, Positif, Negatif. Jaraknya berturut-turut: d1=1 (Pos), d2=2 (Pos), d3=0.5 (Neg). Gunakan inverse distance weight (w=1/d) untuk menentukan kelas prediksi!",
        formula: "Score(Kelas) = Σ w_i = Σ (1/d_i)",
        algorithm: "1. Bobot Positif (1): 1 / 1 = 1.0\n2. Bobot Positif (2): 1 / 2 = 0.5. Total Score Positif = 1.0 + 0.5 = 1.5.\n3. Bobot Negatif (3): 1 / 0.5 = 2.0. Total Score Negatif = 2.0.\n4. Kelas prediksi = Negatif (2.0 > 1.5).",
        detail: "Metode ini mencegah bias mayoritas ketika tetangga beda kelas kebetulan jumlahnya lebih banyak tapi posisinya lebih jauh. Di sini Tetangga Negatif menang karena posisinya paling dekat (0.5).",
        reference: "File: [!] metkuan 8-14.pdf, Topik: Weighted KNN"
    },
    {
        id: 26,
        question: "[Hitungan - Bayes Posterior LDA] Probabilitas awal sawah terkena virus (P_virus) = 0.1. Peluang melihat daun kuning (data) jika sawah terkena virus = 0.9. Peluang melihat daun kuning secara total di semua kondisi (P_data) = 0.2. Berapa probabilitas sawah terkena virus jika kita melihat daun kuning?",
        formula: "P(Virus | Data) = [ P(Data | Virus) * P(Virus) ] / P(Data)",
        algorithm: "1. P(Data|Virus) * P(Virus) = 0.9 * 0.1 = 0.09 (Likelihood).\n2. P(Data) = 0.20 (Evidence).\n3. P(Virus | Data) = 0.09 / 0.20 = 0.45 atau 45%.",
        detail: "Meskipun ciri-ciri fisiknya (daun kuning) sangat kuat sebesar 0.9 saat terkena virus, peluang aktual (Posterior) hanya 45% karena base-rate populasi virus tersebut (prior) sangat langka (cuma 0.1).",
        reference: "File: [!] metkuan 8-14.pdf, Topik: Teorema Bayes"
    },
    {
        id: 27,
        question: "[Hitungan - Fungsi Discriminant Fisher] Sebuah fungsi skor diskriminan LDA: Z = -1.0 + 0.5(Luas) + 2.0(Kadar). Jika Luas = 4 Ha dan Kadar = 1 %, klasifikasikan wilayah ini (Batas Cut-off = 0, Z>0 masuk Grup 1, Z<0 Grup 2)!",
        formula: "Z_score = β0 + β1*X1 + β2*X2",
        algorithm: "1. Substitusi X1 = 4 dan X2 = 1.\n2. Z = -1.0 + (0.5 * 4) + (2.0 * 1).\n3. Z = -1.0 + 2.0 + 2.0 = 3.0.\n4. Karena Z = 3.0 > 0, wilayah diklasifikasikan ke Grup 1.",
        detail: "Fungsi LDA bekerja seperti regresi linier murni, namun tujuannya bukan memprediksi nilai kontinu, melainkan memotong ruang dimensi dengan bidang hiper (hyperplane) menjadi dua zona kategori.",
        reference: "File: [!] metkuan 8-14.pdf, Topik: Discriminant Function"
    },
    {
        id: 28,
        question: "[Hitungan - Jarak Mahalanobis Sederhana] Diketahui titik X=(2, 2) dan rata-rata Populasi μ=(0, 0). Jika variabel tersebut independen (kovarians=0) dengan Standar Deviasi masing-masing bernilai 2 (Maka Matriks Inverse Covariance adalah diagonal matriks bernilai 1/4). Hitung Kuadrat Jarak Mahalanobis (D²)!",
        formula: "D² = (X - μ)^T * Σ^(-1) * (X - μ) \nPada kondisi variabel independen: D² = Σ [ (X_i - μ_i)² / σ_i² ]",
        algorithm: "1. Hitung kontribusi dimensi 1: (2 - 0)² / 2² = 4 / 4 = 1.\n2. Hitung kontribusi dimensi 2: (2 - 0)² / 2² = 4 / 4 = 1.\n3. Tambahkan keduanya: D² = 1 + 1 = 2.",
        detail: "Jarak Mahalanobis mendiskon (menurunkan pembobotan) variabel yang memiliki penyebaran varians yang sangat lebar, sehingga menghindari bias perbedaan satuan pengukuran.",
        reference: "File: [!] metkuan 8-14.pdf, Topik: Mahalanobis Distance"
    },
    {
        id: 29,
        question: "[Hitungan - Prediksi Regresi Linear] Persamaan regresi untuk memprediksi tinggi tanaman (Y cm) dari intensitas cahaya (X lux): Y = 10 + 0.5X. Berapa tinggi tanaman diprediksi jika cahaya adalah 20 lux?",
        formula: "Y-hat = a + bX",
        algorithm: "1. Masukkan X = 20 ke persamaan.\n2. Y-hat = 10 + (0.5 * 20).\n3. Y-hat = 10 + 10 = 20 cm.",
        detail: "Ini adalah dasar pemodelan linier Ordinary Least Squares. Sisa selisih dengan observasi aktual disebut dengan residual error term.",
        reference: "File: Metode Kuantitatif (1).pdf, Topik: Prediksi Regresi"
    },
    {
        id: 30,
        question: "[Hitungan - Residual Regresi] Menggunakan persamaan Y = 10 + 0.5X, dan pada X=20, tinggi tanaman prediksi Y-hat = 20 cm. Jika dari pengamatan lapangan nyata (Aktual) tinggi tanaman pada 20 lux adalah 25 cm, berapakah nilai Error (Residual)-nya?",
        formula: "Residual (e) = Y_Aktual - Y_Prediksi",
        algorithm: "1. Catat Y Aktual = 25.\n2. Catat Y Prediksi = 20.\n3. e = 25 - 20 = 5 cm.",
        detail: "Error sebesar 5 cm menunjukkan model kita under-predicting (kurang memperkirakan potensi riil di lapangan) pada titik observasi tersebut.",
        reference: "File: Metode Kuantitatif (1).pdf, Topik: Residual Regresi"
    },
    {
        id: 31,
        question: "[Hitungan - Uji Signifikansi (t-Test) Regresi] Koefisien regresi pupuk (b) adalah 2.5 dengan Standar Error (SE) sebesar 0.5. Hitung nilai t-hitung untuk menguji apakah pupuk berpengaruh signifikan (H0: b = 0)!",
        formula: "t-hitung = (b - 0) / SE(b)",
        algorithm: "1. Bagi koefisien estimasi dengan margin error-nya.\n2. t = 2.5 / 0.5.\n3. t = 5.0.",
        detail: "Nilai t-hitung sebesar 5 (jauh melebihi angka ajaib 1.96 untuk α=0.05), mengisyaratkan p-value sangat kecil. Berarti secara statistik pupuk terbukti berpengaruh kuat.",
        reference: "File: Metode Kuantitatif (1).pdf, Topik: Uji Parsial t Regresi"
    },
    {
        id: 32,
        question: "[Hitungan - Tolerance & Multikolinearitas (VIF)] Untuk mengecek multikolinearitas, variabel Bebas X1 diregresikan ke variabel bebas lainnya (X2, X3) dan menghasilkan Koefisien Determinasi R² = 0.9. Hitung angka VIF dari variabel X1!",
        formula: "Tolerance = 1 - R²\nVIF = 1 / Tolerance",
        algorithm: "1. Hitung Tolerance = 1 - 0.9 = 0.1.\n2. Hitung VIF = 1 / 0.1 = 10.",
        detail: "VIF = 10 merupakan garis merah mutlak di statistika yang menandakan adanya multikolinearitas fatal pada variabel X1. Solusinya X1 bisa didrop dari model atau diubah dengan metode PCA Regression.",
        reference: "File: Metode Kuantitatif (1).pdf, Topik: Uji Asumsi VIF"
    },
    {
        id: 33,
        question: "[Hitungan - Regresi Logistik (Odds Ratio)] Hasil regresi logistik variabel 'Pemberian Pelatihan' terhadap probabilitas 'Kelulusan' adalah koefisien β = 0.693. Hitunglah Odds Ratio kelulusannya! (Asumsi e^0.693 ≈ 2.0)",
        formula: "Odds Ratio = e^β",
        algorithm: "1. Nilai pangkat dari eksponensial Euler (e) = 0.693.\n2. OR = e^(0.693) = 2.0.",
        detail: "Odds ratio 2.0 ini diinterpretasikan secara verbal: Siswa yang mengikuti pelatihan memiliki probabilitas kelulusan sebesar 2 kali lipat dibandingkan siswa yang tidak mengikuti pelatihan.",
        reference: "File: [!] metkuan 8-14.pdf, Topik: Odds Ratio Regresi Logistik"
    },
    {
        id: 34,
        question: "[Hitungan - Proporsi Eigen Analisis Faktor] Analisis faktor pada 5 variabel menghasilkan Faktor I yang memiliki Nilai Eigen = 2.5. Berapa rasio varians total yang sukses dirangkum faktor ini?",
        formula: "Proporsi = (Nilai Eigen / p) * 100% (p = total observasi variabel)",
        algorithm: "1. Bagi nilai eigen dengan total variabel awal: 2.5 / 5.\n2. Hasil desimal: 0.50.\n3. Jadikan persen: 0.50 * 100% = 50%.",
        detail: "Faktor 1 ini sangat mendominasi informasi. Separuh informasi dari 5 indikator kompleks tersebut cukup terwakili hanya dengan 1 struktur laten saja.",
        reference: "File: [!] metkuan 8-14.pdf, Topik: Faktor Proporsi Varians"
    },
    {
        id: 35,
        question: "[Hitungan - Evaluasi Matrix: Akurasi] Hasil prediksi mendeteksi Hama: (TP = 30), Sehat Ditebak Sehat (TN = 60), Sehat Ditebak Hama (FP = 5), Hama Ditebak Sehat (FN = 5). Hitung Accuracy!",
        formula: "Akurasi = (TP + TN) / (TP + TN + FP + FN)",
        algorithm: "1. Tebakan Benar = 30 + 60 = 90.\n2. Total Data Uji = 30 + 60 + 5 + 5 = 100.\n3. Akurasi = 90 / 100 = 90%.",
        detail: "Akurasi sangat tinggi (90%). Namun, kita harus selalu mengecek matriks Precision dan Recall, karena 90% akurasi tidak selalu menjamin mesin handal mendeteksi kasus bergejala minoritas.",
        reference: "File: [!] metkuan 8-14.pdf, Topik: Akurasi Confusion Matrix"
    },
    {
        id: 36,
        question: "[Hitungan - Evaluasi Matrix: Precision] Berdasarkan kasus (TP=30, TN=60, FP=5, FN=5). Berapa nilai Precision untuk prediksi Hama?",
        formula: "Precision = TP / (TP + FP)",
        algorithm: "1. Total tebakan Hama oleh mesin = 30 (TP) + 5 (FP) = 35 mesin berbunyi alarm Hama.\n2. Realita yang benar-benar Hama dari alarm tersebut = 30 (TP).\n3. Presisi = 30 / 35 = 0.857 atau 85.7%.",
        detail: "Artinya, jika model memberi 'Alarm Hama', maka peluang bahwa wilayah tersebut memang terkena Hama adalah 85.7% (Reliabilitas tebakan positif).",
        reference: "File: [!] metkuan 8-14.pdf, Topik: Precision Klasifikasi"
    },
    {
        id: 37,
        question: "[Hitungan - Evaluasi Matrix: Recall / Sensitivity] Berdasarkan kasus (TP=30, TN=60, FP=5, FN=5). Berapa nilai Recall/Sensitivitas Hama?",
        formula: "Recall = TP / (TP + FN)",
        algorithm: "1. Total Hama sesungguhnya di lapangan = 30 (TP) + 5 (FN yang tak terdeteksi) = 35 lahan Hama aktual.\n2. Yang berhasil dicari mesin = 30 (TP).\n3. Recall = 30 / 35 = 0.857 atau 85.7%.",
        detail: "Kebetulan pada matriks simetris ini Presisi dan Recall bernilai sama (Harmonic balance-nya sempurna).",
        reference: "File: [!] metkuan 8-14.pdf, Topik: Sensitivitas Klasifikasi"
    },
    {
        id: 38,
        question: "[Hitungan - Index PCA Agromaritim] Skor PC1 tambak udang adalah 3. Skor PC2 adalah -2. Jika kontribusi varians PC1 adalah 70% dan PC2 adalah 20%, berapakah Indeks Kualitas Perairan terpadunya?",
        formula: "Indeks (I) = (PC1*W1 + PC2*W2) / (W1 + W2)",
        algorithm: "1. Hitung total kontribusi = 0.70 + 0.20 = 0.90.\n2. Hitung numerator tertimbang: (3 * 0.70) + (-2 * 0.20) = 2.10 - 0.40 = 1.70.\n3. Indeks = 1.70 / 0.90 = 1.888.",
        detail: "Indeks ini (1.888) digunakan sebagai metrik tunggal referensi agregat dari semua sensor-sensor kualitas air di perairan tersebut tanpa harus pusing memantau 15 variabel satu per satu.",
        reference: "File: Metode Kuantitatif (1).pdf, Topik: Index PCA"
    },
    {
        id: 39,
        question: "[Hitungan - T-Test Mean Clustering] Klaster 1 memiliki rata-rata berat tuna 12kg dengan standar error 1kg. Klaster 2 memiliki rata-rata berat 10kg dengan SE 1kg. Hitung t-hitung perkiraan perbedaan rata-ratanya!",
        formula: "t = (Mean_1 - Mean_2) / √(SE1² + SE2²)",
        algorithm: "1. Selisih Rata-rata = 12 - 10 = 2.\n2. Standard error gabungan = √(1² + 1²) = √2 = 1.414.\n3. t = 2 / 1.414 = 1.414.",
        detail: "Nilai t 1.414 ini belum tentu signifikan secara statistik (jika alfa=0.05 t_tabel=1.96). Maka kita tidak bisa mengklaim 100% klaster tersebut memiliki ukuran tuna yang berbeda nyata.",
        reference: "File: [!] metkuan 8-14.pdf, Topik: Uji Beda Klaster"
    },
    {
        id: 40,
        question: "[Hitungan - Regresi Logistik Sigmoid] Selesaikan model peluang P = 1 / (1 + e^-X). Jika nilai model diskriminan kombinasi linier variabel bebas X bernilai nol (X=0), berapa besaran probabilitas (P) nya?",
        formula: "P = 1 / (1 + e^0)",
        algorithm: "1. Masukkan nilai X = 0.\n2. e pangkat 0 = 1.\n3. Penyebut = (1 + 1) = 2.\n4. Probabilitas = 1 / 2 = 0.5 (50%).",
        detail: "Di Regresi Logistik Biner, jika skor logit sama dengan 0 mutlak, titik keputusannya (Cut-off probabilitas) adalah tepat seperti menebak koin (50% peluang kelas positif, 50% kelas negatif).",
        reference: "File: [!] metkuan 8-14.pdf, Topik: Fungsi Sigmoid Regresi Logistik"
    }
];

let currentIndex = 0;

const questionText = document.getElementById('questionText');
const currentBadge = document.getElementById('currentBadge');
const progressBar = document.getElementById('progressBar');
const statValue = document.getElementById('statValue');
const answerInput = document.getElementById('answerInput');
const btnCheck = document.getElementById('btnCheck');
const btnNext = document.getElementById('btnNext');
const btnPrev = document.getElementById('btnPrev');
const answerReveal = document.getElementById('answerReveal');

// Reveal Sections
const detailContent = document.getElementById('detailContent');
const formulaContent = document.getElementById('formulaContent');
const algorithmContent = document.getElementById('algorithmContent');
const referenceContent = document.getElementById('referenceContent');

function loadQuestion(index) {
    const data = quizData[index];
    
    // Animate transition
    const card = document.querySelector('.question-card');
    card.style.animation = 'none';
    card.offsetHeight; /* trigger reflow */
    card.style.animation = 'slideUp 0.5s ease-out';

    questionText.textContent = data.question;
    // Pembedaan badge antara Teori dan Hitungan
    const typeLabel = index < 10 ? '📚 Soal Teori & Konsep' : '🧮 Soal Perhitungan Matematis';
    currentBadge.textContent = `Soal ${index + 1} dari ${quizData.length}`;
    document.querySelector('.question-header span:last-child').textContent = typeLabel;

    statValue.textContent = `${index + 1} / ${quizData.length}`;
    
    const progressPercent = ((index + 1) / quizData.length) * 100;
    progressBar.style.width = `${progressPercent}%`;

    // Reset UI
    answerInput.value = '';
    answerReveal.classList.remove('active');
    btnCheck.innerHTML = `<span>Cek Jawaban Rinci</span> 💡`;
    
    // Update button states
    btnPrev.disabled = index === 0;
    btnPrev.style.opacity = index === 0 ? '0.5' : '1';
    btnPrev.style.cursor = index === 0 ? 'not-allowed' : 'pointer';

    btnNext.disabled = index === quizData.length - 1;
    btnNext.style.opacity = index === quizData.length - 1 ? '0.5' : '1';
    btnNext.style.cursor = index === quizData.length - 1 ? 'not-allowed' : 'pointer';

    // Populate reveal content
    detailContent.textContent = data.detail;
    formulaContent.textContent = data.formula;
    algorithmContent.textContent = data.algorithm;
    referenceContent.textContent = data.reference;
}

btnCheck.addEventListener('click', () => {
    if (answerInput.value.trim() === '') {
        alert('Silakan tulis jawaban atau perhitunganmu terlebih dahulu sebelum melihat kunci jawaban!');
        answerInput.focus();
        return;
    }

    if (!answerReveal.classList.contains('active')) {
        answerReveal.classList.add('active');
        btnCheck.innerHTML = `<span>Jawaban Terbuka</span> ✓`;
        
        // Scroll to reveal
        setTimeout(() => {
            answerReveal.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 100);
    }
});

btnNext.addEventListener('click', () => {
    if (currentIndex < quizData.length - 1) {
        currentIndex++;
        loadQuestion(currentIndex);
    }
});

btnPrev.addEventListener('click', () => {
    if (currentIndex > 0) {
        currentIndex--;
        loadQuestion(currentIndex);
    }
});

// Initialize first question
document.addEventListener('DOMContentLoaded', () => {
    loadQuestion(0);
});
