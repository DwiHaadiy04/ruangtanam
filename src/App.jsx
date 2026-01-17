import React, { useState, useEffect } from 'react';
import { Leaf, MapPin, Sun, ArrowRight, Sprout, TreeDeciduous, Info, Bird, Bug, MountainSnow, AlertTriangle, Shield, Droplets, Wind, RotateCcw, Thermometer } from 'lucide-react';

const RuangTanam = () => {
  const [location, setLocation] = useState('');
  const [environment, setEnvironment] = useState('');
  const [result, setResult] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [floatingLeaves, setFloatingLeaves] = useState([]);
  const [floatingTrees, setFloatingTrees] = useState([]);
  const [floatingFlowers, setFloatingFlowers] = useState([]);

  // State baru untuk Flip Card
  const [isInfoFlipped, setIsInfoFlipped] = useState(false);

  // State untuk Splash Screen
  const [showSplash, setShowSplash] = useState(true);

  // State untuk fitur tambahan
  const [showCalendar, setShowCalendar] = useState(false);
  const [showCostCalculator, setShowCostCalculator] = useState(false);
  const [selectedPlant, setSelectedPlant] = useState(null);
  const [gardenSize, setGardenSize] = useState('');
  const [budget, setBudget] = useState('');
  const [favorites, setFavorites] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showSeasonalTips, setShowSeasonalTips] = useState(false);
  const [showReminders, setShowReminders] = useState(false);
  const [showCommunity, setShowCommunity] = useState(false);
  const [showEncyclopedia, setShowEncyclopedia] = useState(false);
  const [selectedPlantDetail, setSelectedPlantDetail] = useState(null);

  useEffect(() => {
    const leaves = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 10 + Math.random() * 10,
    }));
    setFloatingLeaves(leaves);

    const trees = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 8,
      duration: 15 + Math.random() * 15,
      size: 20 + Math.random() * 20,
    }));
    setFloatingTrees(trees);

    const flowers = Array.from({ length: 12 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 6,
      duration: 8 + Math.random() * 8,
      type: ['🌸', '🌺', '🌻', '🌷', '🌹'][Math.floor(Math.random() * 5)],
    }));
    setFloatingFlowers(flowers);

    // Splash screen will be dismissed by user clicking the button
  }, []);

  const plantDatabase = {
    'pusat-panas': {
      title: 'Pusat Kota + Panas/Gersang',
      subtitle: 'Tanaman Tahan Panas & Polusi',
      problems: ['Tanah keras & terbatas', 'Polusi udara tinggi', 'Suhu panas ekstrem', 'Minim ruang'],
      solution: 'Vertical Garden & Container Planting',
      technique: 'Gunakan media tanam ringan dengan sistem drainase baik. Manfaatkan dinding vertikal untuk efisiensi ruang.',
      
      soilAnalysis: {
        damageRisk: 45,
        riskDescription: 'Risiko retak pada beton dan erosi permukaan akibat hujan lebat yang tidak terserap.',
        erosionControl: 'Akar serabut tanaman pot menahan media tanam. Sistem vertikal mencegah panas tembus langsung ke dinding struktural.'
      },
      ecosystem: {
        primary: 'Serangga Penyerbuk',
        animals: ['Lebah Madu', 'Kupu-kupu', 'Burung Pipit', 'Kumbang'],
        benefit: 'Membantu penyerbukan tanaman hias dan membantu siklus mikro di taman kota.'
      },
      extraInfo: 'Tanaman ini berfungsi sebagai "AC Alami" yang dapat menurunkan suhu ruangan sekitar hingga 3-5°C.',

      plants: [
        { name: 'Lidah Mertua', latin: 'Sansevieria', temp: '25-35°C', benefit: 'Pembersih udara super, tahan panas ekstrem' },
        { name: 'Kamboja', latin: 'Plumeria', temp: '25-32°C', benefit: 'Tahan kekeringan, bunga harum' },
        { name: 'Kaktus Hias', latin: 'Cactaceae', temp: '20-38°C', benefit: 'Minim perawatan, tahan panas' },
        { name: 'Sukulen', latin: 'Succulent', temp: '18-30°C', benefit: 'Hemat air, cocok pot kecil' },
        { name: 'Portulaca', latin: 'Portulaca grandiflora', temp: '25-35°C', benefit: 'Bunga warna-warni, tahan terik' },
        { name: 'Paku-pakuan', latin: 'Pteridophyta', temp: '22-30°C', benefit: 'Cocok vertical garden' },
        { name: 'Sri Rejeki', latin: 'Aglaonema', temp: '20-30°C', benefit: 'Tahan polusi, mudah tumbuh' },
        { name: 'Aloe Vera', latin: 'Aloe barbadensis', temp: '20-30°C', benefit: 'Multifungsi, obat luka bakar' },
        { name: 'Bromelia', latin: 'Bromeliaceae', temp: '25-32°C', benefit: 'Warna cerah, tahan panas' },
        { name: 'Adenium', latin: 'Adenium obesum', temp: '25-35°C', benefit: 'Bunga cantik, tahan kering' },
        { name: 'Zamioculcas', latin: 'ZZ Plant', temp: '18-30°C', benefit: 'Super tahan banting, minim air' },
        { name: 'Lavender', latin: 'Lavandula', temp: '20-28°C', benefit: 'Aromaterapi, tahan panas' },
        { name: 'Bunga Matahari', latin: 'Helianthus annuus', temp: '20-30°C', benefit: 'Bunga besar, menarik lebah' },
        { name: 'Bunga Kertas', latin: 'Bougainvillea', temp: '25-35°C', benefit: 'Bunga berwarna, pagar hidup' },
        { name: 'Mawar', latin: 'Rosa', temp: '18-25°C', benefit: 'Bunga cantik, nilai estetika tinggi' }
      ]
    },
    'pusat-teduh': {
      title: 'Pusat Kota + Teduh/Rindang',
      subtitle: 'Tanaman Indoor & Shade Tolerant',
      problems: ['Minim sinar matahari', 'Kelembaban tinggi', 'Ruang terbatas', 'Sirkulasi udara terbatas'],
      solution: 'Indoor Gardening & Shade Plants',
      technique: 'Pilih tanaman yang toleran cahaya rendah. Gunakan pot dengan drainase baik dan media porous untuk mencegah akar busuk.',

      soilAnalysis: {
        damageRisk: 20, 
        riskDescription: 'Risiko rendah, namun tanah dalam pot bisa membusuk jika drainase buruk menyebabkan jamur.',
        erosionControl: 'Sistem akar dalam pot menjaga struktur media tetap gembur dan porous, mencegah kompresi tanah.'
      },
      ecosystem: {
        primary: 'Mikrofauna Tanah',
        animals: ['Cacing Tanah', 'Laba-laba', 'Kumbang Tanah'],
        benefit: 'Menjaga kesehatan tanah dalam pot dan mengendalikan hama serangga kecil secara alami.'
      },
      extraInfo: 'Sangat efektif menyerap gas VOC (Volatile Organic Compounds) dari cat dan furnitur ruangan.',

      plants: [
        { name: 'Monstera', latin: 'Monstera deliciosa', temp: '18-28°C', benefit: 'Daun hias eksotis, tahan indoor' },
        { name: 'Philodendron', latin: 'Philodendron', temp: '20-30°C', benefit: 'Mudah tumbuh, pembersih udara' },
        { name: 'Calathea', latin: 'Calathea', temp: '20-26°C', benefit: 'Corak daun unik, suka teduh' },
        { name: 'Pothos', latin: 'Epipremnum aureum', temp: '18-30°C', benefit: 'Merambat indah, tahan indoor' },
        { name: 'Peace Lily', latin: 'Spathiphyllum', temp: '20-28°C', benefit: 'Bunga putih elegan, filter udara' },
        { name: 'Dieffenbachia', latin: 'Dieffenbachia', temp: '20-30°C', benefit: 'Daun besar dekoratif' },
        { name: 'Syngonium', latin: 'Syngonium podophyllum', temp: '18-28°C', benefit: 'Compact, cocok meja kerja' },
        { name: 'Fittonia', latin: 'Fittonia', temp: '20-26°C', benefit: 'Warna-warni, terrarium friendly' },
        { name: 'Anthurium', latin: 'Anthurium', temp: '20-28°C', benefit: 'Bunga tahan lama, elegan' },
        { name: 'Maranta', latin: 'Maranta leuconeura', temp: '18-26°C', benefit: 'Prayer plant, gerakan unik' },
        { name: 'Pilea', latin: 'Pilea peperomioides', temp: '15-24°C', benefit: 'Chinese money plant, trendy' },
        { name: 'Begonia', latin: 'Begonia', temp: '18-24°C', benefit: 'Bunga indoor cantik' }
      ]
    },
    'pinggiran-panas': {
      title: 'Pinggiran Kota + Panas/Gersang',
      subtitle: 'Pohon Peneduh & Produktif',
      problems: ['Tanah keras/liat', 'Minim nutrisi', 'Lahan luas tapi gersang', 'Paparan sinar penuh'],
      solution: 'Ground Planting & Soil Amendment',
      technique: 'Campur tanah dengan kompos dan sekam. Buat lubang tanam besar (80x80cm) dan beri mulsa untuk retensi air. Siram rutin tahun pertama.',

      soilAnalysis: {
        damageRisk: 90,
        riskDescription: 'SANGAT BAHAYA: Tanah liat keras retak saat kering dan mudah longsor saat hujan deras.',
        erosionControl: 'Akar tunggang pohon dalam menembus lapisan tanah keras, mengikat partikel tanah secara struktural menahan longsor.'
      },
      ecosystem: {
        primary: 'Satwa Urban & Kebun',
        animals: ['Burung Gagak', 'Merpati', 'Tupai', 'Kelelawar Pemakan Buah', 'Lebah'],
        benefit: 'Menyediakan sarang tempat berteduh dan sumber pakan buah untuk satwa liar perkotaan.'
      },
      extraInfo: 'Satu pohon dewasa dapat menyerap hingga 22kg CO2 per tahun dan menghasilkan oksigen untuk 4 orang.',

      plants: [
        { name: 'Mangga', latin: 'Mangifera indica', temp: '25-35°C', benefit: 'Buah manis, peneduh alami' },
        { name: 'Pucuk Merah', latin: 'Syzygium oleina', temp: '25-32°C', benefit: 'Peneduh cepat tumbuh, estetik' },
        { name: 'Jambu Air', latin: 'Syzygium aqueum', temp: '25-30°C', benefit: 'Buah segar, tahan panas' },
        { name: 'Ketapang Kencana', latin: 'Terminalia mantaly', temp: '25-35°C', benefit: 'Peneduh jalan, daun rimbun' },
        { name: 'Trembesi', latin: 'Samanea saman', temp: '28-38°C', benefit: 'Carbon sink terbaik' },
        { name: 'Mahoni', latin: 'Swietenia mahagoni', temp: '25-35°C', benefit: 'Kayu kuat, pengusir nyamuk' },
        { name: 'Alpukat', latin: 'Persea americana', temp: '20-30°C', benefit: 'Buah bergizi, peneduh' },
        { name: 'Jambu Biji', latin: 'Psidium guajava', temp: '23-32°C', benefit: 'Vitamin C tinggi, adaptif' },
        { name: 'Kelengkeng', latin: 'Dimocarpus longan', temp: '25-32°C', benefit: 'Buah manis, peneduh bagus' },
        { name: 'Kersen', latin: 'Muntingia calabura', temp: '25-35°C', benefit: 'Cepat berbuah, tahan kering' },
        { name: 'Belimbing', latin: 'Averrhoa carambola', temp: '25-35°C', benefit: 'Buah unik, produktif' },
        { name: 'Asam Jawa', latin: 'Tamarindus indica', temp: '25-35°C', benefit: 'Bumbu dapur, peneduh besar' },
        { name: 'Sirsak', latin: 'Annona muricata', temp: '25-32°C', benefit: 'Buah manis, nilai obat tinggi' },
        { name: 'Sukun', latin: 'Artocarpus altilis', temp: '25-32°C', benefit: 'Buah karbohidrat, produktif' },
        { name: 'Nangka', latin: 'Artocarpus heterophyllus', temp: '25-32°C', benefit: 'Buah besar, peneduh' }
      ]
    },
    'pinggiran-teduh': {
      title: 'Pinggiran Kota + Teduh/Rindang',
      subtitle: 'Pohon Buah & Kayu Toleran Teduh',
      problems: ['Tanah keras perlu amendmen', 'Kelembaban tinggi', 'Cahaya terbatas', 'Kompetisi akar'],
      solution: 'Shade-Tolerant Trees & Under-Canopy Planting',
      technique: 'Pilih pohon yang toleran naungan. Buat lubang tanam besar (100x100cm) dengan campuran kompos, sekam, dan pupuk kandang. Mulsa tebal untuk retensi kelembaban.',

      soilAnalysis: {
        damageRisk: 65,
        riskDescription: 'SEDANG: Air cenderung menggenang di permukaan tanah, mengakibatkan erosi permukaan (splash erosion).',
        erosionControl: 'Daun rindun menghambat kecepatan jatuhnya air hujan, mulsa di bawah pohon menyerap air dan menjaga struktur tanah.'
      },
      ecosystem: {
        primary: 'Satwa Hutan & Serangga',
        animals: ['Burung Hantu', 'Unta', 'Capung', 'Kodok', 'Rusa (jika area luas)'],
        benefit: 'Menciptakan mikro-iklim lembab yang ideal untuk amfibi dan serangga pengurai.'
      },
      extraInfo: 'Sistem tanam lapis-lapis (multistrata) ini meniru ekosistem hutan hujan alami yang paling stabil.',

      plants: [
        { name: 'Durian', latin: 'Durio zibethinus', temp: '25-30°C', benefit: 'Raja buah, nilai ekonomi tinggi, toleran teduh' },
        { name: 'Rambutan', latin: 'Nephelium lappaceum', temp: '25-32°C', benefit: 'Buah manis, tumbuh baik di naungan' },
        { name: 'Duku/Langsat', latin: 'Lansium domesticum', temp: '25-30°C', benefit: 'Buah premium, suka teduh alami' },
        { name: 'Manggis', latin: 'Garcinia mangostana', temp: '25-30°C', benefit: 'Ratu buah, butuh naungan parsial' },
        { name: 'Petai', latin: 'Parkia speciosa', temp: '25-32°C', benefit: 'Nilai jual tinggi, adaptif teduh' },
        { name: 'Jengkol', latin: 'Archidendron pauciflorum', temp: '25-32°C', benefit: 'Pohon besar, tahan naungan' },
        { name: 'Cempedak', latin: 'Artocarpus integer', temp: '25-30°C', benefit: 'Buah harum, toleran teduh' },
        { name: 'Nangka', latin: 'Artocarpus heterophyllus', temp: '25-32°C', benefit: 'Produktif, tahan di bawah kanopi' },
        { name: 'Sukun', latin: 'Artocarpus altilis', temp: '25-30°C', benefit: 'Sumber karbohidrat, adaptif teduh' },
        { name: 'Alpukat', latin: 'Persea americana', temp: '20-28°C', benefit: 'Buah bergizi, toleran naungan parsial' },
        { name: 'Coklat/Kakao', latin: 'Theobroma cacao', temp: '22-28°C', benefit: 'Butuh naungan, nilai ekonomi tinggi' },
        { name: 'Salam', latin: 'Syzygium polyanthum', temp: '25-32°C', benefit: 'Bumbu dapur, peneduh kecil' }
      ]
    }
  };

  const handleSubmit = async () => {
    if (location && environment) {
      setIsLoading(true);
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      const key = `${location}-${environment}`;
      setResult(plantDatabase[key]);
      setShowResult(true);
      setIsLoading(false);
    }
  };

  const toggleFavorite = (plant) => {
    setFavorites(prev => {
      const isFavorite = prev.some(fav => fav.name === plant.name);
      if (isFavorite) {
        return prev.filter(fav => fav.name !== plant.name);
      } else {
        return [...prev, plant];
      }
    });
  };

  const resetForm = () => {
    setLocation('');
    setEnvironment('');
    setResult(null);
    setShowResult(false);
    setIsInfoFlipped(false); // Reset flip card saat kembali
    setShowCalendar(false);
    setShowCostCalculator(false);
    setSelectedPlant(null);
    setGardenSize('');
    setBudget('');
    setShowSeasonalTips(false);
    setShowReminders(false);
    setShowCommunity(false);
    setShowEncyclopedia(false);
    setSelectedPlantDetail(null);
  };

  const getRiskColor = (risk) => {
    if (risk < 40) return 'text-green-600 bg-green-100';
    if (risk < 70) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  const getRiskWidth = (risk) => {
    return `${risk}%`;
  };

  // Splash Screen Component
  if (showSplash) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-700 via-emerald-600 to-teal-600 flex items-center justify-center relative overflow-hidden">
        {/* Floating Background Elements */}
        <div className="absolute inset-0">
          {floatingLeaves.slice(0, 5).map((leaf) => (
            <div
              key={leaf.id}
              className="absolute opacity-30 text-white pointer-events-none animate-pulse"
              style={{
                left: `${leaf.left}%`,
                top: `${Math.random() * 100}%`,
                animation: `float 3s infinite ease-in-out`,
                animationDelay: `${leaf.delay}s`
              }}
            >
              <Leaf size={32} />
            </div>
          ))}
        </div>

        <div className="text-center z-10 animate-fadeInUp">
          <div className="bg-white/20 p-6 rounded-full mb-8 animate-pulse-slow backdrop-blur-sm">
            <img src="/logo.svg" alt="Ruang Tanam Logo" className="w-20 h-20" />
          </div>
          <h1 className="text-6xl font-bold text-white mb-4 tracking-tight">Ruang Tanam</h1>
          <p className="text-emerald-100 text-xl">Solusi Urban Farming & Konservasi Tanah</p>
          <div className="mt-8">
            <button
              onClick={() => setShowSplash(false)}
              className="bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-full text-xl font-bold
                         hover:bg-white/30 transform hover:scale-105 active:scale-95 transition-all duration-300
                         flex items-center gap-3 shadow-lg hover:shadow-2xl group"
            >
              Mulai Eksplorasi
              <ArrowRight className="group-hover:translate-x-2 transition-transform" size={24} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 relative overflow-x-hidden">
      {/* Floating Leaves Animation */}
      {floatingLeaves.map((leaf) => (
        <div
          key={leaf.id}
          className="absolute opacity-20 text-green-600 pointer-events-none"
          style={{
            left: `${leaf.left}%`,
            animation: `float ${leaf.duration}s infinite ease-in-out`,
            animationDelay: `${leaf.delay}s`,
            top: '-50px'
          }}
        >
          <Leaf size={24} />
        </div>
      ))}

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(-50px) rotate(0deg); }
          50% { transform: translateY(100vh) rotate(360deg); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.05); }
        }
        @keyframes shimmer {
          0% { background-position: -1000px 0; }
          100% { background-position: 1000px 0; }
        }
        
        /* FLIP CARD STYLES */
        .perspective-1000 { perspective: 1000px; }
        .transform-style-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
        .rotate-y-180 { transform: rotateY(180deg); }
        
        .animate-fadeInUp { animation: fadeInUp 0.6s ease-out; }
        .animate-pulse-slow { animation: pulse-slow 3s ease-in-out infinite; }
        .shimmer {
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.5), transparent);
          background-size: 1000px 100%;
          animation: shimmer 2s infinite;
        }
      `}</style>

      {/* Header */}
      <header className="relative z-10 bg-gradient-to-r from-green-700 via-emerald-600 to-teal-600 text-white shadow-2xl">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-center gap-4 animate-fadeInUp">
            <div className="bg-white/20 p-3 rounded-full animate-pulse-slow backdrop-blur-sm">
              <img src="/logo.svg" alt="Ruang Tanam Logo" className="w-10 h-10" />
            </div>
            <div>
              <h1 className="text-5xl font-bold tracking-tight">Ruang Tanam</h1>
              <p className="text-emerald-100 mt-2 text-lg">Solusi Urban Farming & Konservasi Tanah</p>
            </div>
          </div>
        </div>
        <div className="h-2 bg-gradient-to-r from-yellow-400 via-green-400 to-emerald-400 shimmer"></div>
      </header>

      <main className="container mx-auto px-4 py-12 relative z-10">
        {!showResult ? (
          <div className="max-w-2xl mx-auto animate-fadeInUp">
            
            {/* FLIP INFO CARD START */}
            <div className="mb-8 h-64 w-full perspective-1000 cursor-pointer group" onClick={() => setIsInfoFlipped(!isInfoFlipped)}>
              <div className={`relative w-full h-full text-center transition-transform duration-700 transform-style-3d shadow-xl rounded-3xl ${isInfoFlipped ? 'rotate-y-180' : ''}`}>
                
                {/* FRONT SIDE */}
                <div className="absolute w-full h-full backface-hidden bg-white rounded-3xl border-2 border-green-100 flex flex-col items-center justify-center p-8 group-hover:scale-[1.02] transition-transform">
                  <div className="bg-emerald-100 p-3 rounded-full mb-4 animate-pulse-slow">
                    <Info className="text-emerald-600" size={32} />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-3">Analisis Lengkap Lahan Anda</h2>
                  <p className="text-gray-600 leading-relaxed text-sm">
                    Selain merekomendasikan tanaman, sistem ini akan menganalisis risiko erosi tanah Anda, 
                    dampak lingkungan, serta satwa liar apa yang bisa bersinergi dengan ekosistem halaman Anda.
                  </p>
                  <p className="text-xs text-emerald-500 mt-4 font-semibold flex items-center gap-1">
                    <RotateCcw size={14} /> Klik kartu untuk tips
                  </p>
                </div>

                {/* BACK SIDE */}
                <div className="absolute w-full h-full backface-hidden rotate-y-180 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-3xl flex flex-col items-center justify-center p-8 text-white shadow-2xl">
                  <h3 className="text-xl font-bold mb-4">💡 3 Tips Cepat Sebelum Mulai</h3>
                  <ul className="text-left space-y-3 text-sm">
                    <li className="flex items-center gap-2">
                      <span className="bg-white/20 p-1 rounded-full">1</span>
                      Perhatikan arah datangnya matahari pagi.
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="bg-white/20 p-1 rounded-full">2</span>
                      Cek apakah tanah mudah digali atau padat.
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="bg-white/20 p-1 rounded-full">3</span>
                      Pikirkan hewan peliharaan di sekitar.
                    </li>
                  </ul>
                </div>

              </div>
            </div>
            {/* FLIP INFO CARD END */}

            {/* Form Card */}
            <div className="bg-white rounded-3xl shadow-2xl p-10 border-2 border-green-100">
              <div className="space-y-8">
                {/* Location Select */}
                <div className="group">
                  <label className="flex items-center gap-3 text-lg font-semibold text-gray-700 mb-4">
                    <MapPin className="text-emerald-600 group-hover:scale-110 transition-transform" size={24} />
                    Lokasi Penanaman
                  </label>
                  <select
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl text-lg focus:border-emerald-500 focus:ring-4 focus:ring-emerald-200 transition-all duration-300 bg-gray-50 hover:bg-white cursor-pointer"
                  >
                    <option value="">-- Pilih Lokasi --</option>
                    <option value="pusat">🏙️ Pusat Kota (Padat, Terbatas)</option>
                    <option value="pinggiran">🌳 Pinggiran Kota (Luas, Terbuka)</option>
                  </select>
                </div>

                {/* Environment Select */}
                <div className="group">
                  <label className="flex items-center gap-3 text-lg font-semibold text-gray-700 mb-4">
                    <Sun className="text-amber-500 group-hover:rotate-180 transition-transform duration-500" size={24} />
                    Kondisi Lingkungan
                  </label>
                  <select
                    value={environment}
                    onChange={(e) => setEnvironment(e.target.value)}
                    className="w-full px-6 py-4 border-2 border-gray-200 rounded-2xl text-lg focus:border-amber-500 focus:ring-4 focus:ring-amber-200 transition-all duration-300 bg-gray-50 hover:bg-white cursor-pointer"
                  >
                    <option value="">-- Pilih Kondisi --</option>
                    <option value="panas">☀️ Panas / Gersang (Full Sun)</option>
                    <option value="teduh">🌙 Teduh / Rindang (Shade)</option>
                  </select>
                </div>

                {/* Submit Button */}
                <button
                  onClick={handleSubmit}
                  disabled={!location || !environment}
                  className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-5 rounded-2xl text-xl font-bold
                           hover:from-emerald-700 hover:to-teal-700 disabled:from-gray-300 disabled:to-gray-400 
                           transform hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg hover:shadow-2xl
                           flex items-center justify-center gap-3 disabled:cursor-not-allowed group"
                >
                  <TreeDeciduous className="group-hover:rotate-12 transition-transform" size={24} />
                  Analisis & Cari Solusi
                  <ArrowRight className="group-hover:translate-x-2 transition-transform" size={24} />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="animate-fadeInUp">
            {/* Result Header */}
            <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-3xl shadow-2xl p-8 mb-8">
              <h2 className="text-4xl font-bold mb-2">{result.title}</h2>
              <p className="text-2xl text-emerald-100">{result.subtitle}</p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8 mb-8">
              {/* Left Column: Problems & Solution */}
              <div className="space-y-8">
                <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-3xl shadow-xl p-8 border-2 border-red-200 transform hover:scale-105 transition-transform">
                  <h3 className="text-2xl font-bold text-red-700 mb-6 flex items-center gap-3">
                    <span className="bg-red-200 p-2 rounded-full">⚠️</span>
                    Tantangan
                  </h3>
                  <ul className="space-y-3">
                    {result.problems.map((problem, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-gray-700">
                        <span className="text-red-500 font-bold text-xl">•</span>
                        <span className="leading-relaxed">{problem}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-3xl shadow-xl p-8 border-2 border-blue-200 transform hover:scale-105 transition-transform">
                  <h3 className="text-2xl font-bold text-blue-700 mb-6 flex items-center gap-3">
                    <span className="bg-blue-200 p-2 rounded-full">💡</span>
                    Solusi & Teknik
                  </h3>
                  <p className="text-xl font-semibold text-blue-900 mb-4">{result.solution}</p>
                  <p className="text-gray-700 leading-relaxed">{result.technique}</p>
                </div>
              </div>

              {/* Right Column: Soil & Ecosystem Analysis */}
              <div className="space-y-8">
                {/* Soil & Erosion Card */}
                <div className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-3xl shadow-xl p-8 border-2 border-amber-200">
                  <h3 className="text-2xl font-bold text-amber-800 mb-6 flex items-center gap-3">
                    <MountainSnow className="text-amber-600" size={28} />
                    Analisis Tanah & Erosi
                  </h3>
                  
                  <div className="mb-6">
                    <div className="flex justify-between items-end mb-2">
                      <span className="text-gray-700 font-semibold">Risiko Kerusakan Tanah (Jika Kosong)</span>
                      <span className={`text-2xl font-bold px-3 py-1 rounded-lg ${getRiskColor(result.soilAnalysis.damageRisk)}`}>
                        {result.soilAnalysis.damageRisk}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all duration-1000 ease-out ${
                          result.soilAnalysis.damageRisk > 70 ? 'bg-red-500' : 
                          result.soilAnalysis.damageRisk > 40 ? 'bg-yellow-500' : 'bg-green-500'
                        }`}
                        style={{ width: getRiskWidth(result.soilAnalysis.damageRisk) }}
                      ></div>
                    </div>
                    <p className="text-sm text-gray-600 mt-2 italic">"{result.soilAnalysis.riskDescription}"</p>
                  </div>

                  <div className="bg-white rounded-xl p-4 border border-amber-100 shadow-sm">
                    <div className="flex items-start gap-3">
                      <Shield className="text-green-600 mt-1" size={20} />
                      <div>
                        <h4 className="font-bold text-gray-800 text-sm uppercase tracking-wide">Mekanisme Penahan Tanah:</h4>
                        <p className="text-gray-700 mt-1 leading-snug">{result.soilAnalysis.erosionControl}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Ecosystem & Animals Card */}
                <div className="bg-gradient-to-br from-teal-50 to-emerald-50 rounded-3xl shadow-xl p-8 border-2 border-teal-200">
                  <h3 className="text-2xl font-bold text-teal-800 mb-6 flex items-center gap-3">
                    <Bug className="text-teal-600" size={28} />
                    Ekosistem & Satwa
                  </h3>
                  
                  <div className="mb-4 text-center">
                    <span className="inline-block bg-teal-200 text-teal-800 px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wider mb-2">
                      Habitat Utama: {result.ecosystem.primary}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mb-6">
                    {result.ecosystem.animals.map((animal, idx) => (
                      <div key={idx} className="bg-white p-3 rounded-xl border border-teal-100 flex items-center gap-2 shadow-sm">
                        {idx % 2 === 0 ? <Bird size={18} className="text-teal-500" /> : <Bug size={18} className="text-teal-500" />}
                        <span className="text-sm font-medium text-gray-700">{animal}</span>
                      </div>
                    ))}
                  </div>

                  <div className="bg-white rounded-xl p-4 border border-teal-100 shadow-sm">
                    <div className="flex items-start gap-3">
                      <Info className="text-teal-600 mt-1" size={20} />
                      <div>
                        <h4 className="font-bold text-gray-800 text-sm uppercase tracking-wide">Manfaat Ekologis:</h4>
                        <p className="text-gray-700 mt-1 leading-snug">{result.ecosystem.benefit}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Extra Info Banner */}
            <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-3xl shadow-xl p-8 mb-8 text-white relative overflow-hidden group">
              <div className="relative z-10 flex items-center gap-4">
                <div className="bg-white/20 p-4 rounded-full backdrop-blur-md group-hover:rotate-12 transition-transform duration-500">
                  <Wind className="text-white" size={32} />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-1">Fakta Unik & Dampak Eksternal</h4>
                  <p className="text-purple-100">{result.extraInfo}</p>
                </div>
              </div>
              <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-white/10 rounded-full blur-3xl group-hover:bg-white/20 transition-colors"></div>
            </div>

            {/* Plants Grid */}
            <div className="mb-8">
              <h3 className="text-3xl font-bold text-gray-800 mb-6 flex items-center gap-3">
                <Leaf className="text-emerald-600" size={32} />
                Rekomendasi Tanaman ({result.plants.length} Jenis)
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {result.plants.map((plant, idx) => (
                  <div
                    key={idx}
                    className="bg-white rounded-2xl shadow-lg p-6 border-2 border-green-100 
                             hover:border-emerald-400 hover:shadow-2xl transform hover:-translate-y-2 
                             transition-all duration-300 group"
                  >
                    <div className="bg-gradient-to-br from-emerald-100 to-green-100 w-16 h-16 rounded-full
                                  flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <span className="text-3xl">
                        {idx % 6 === 0 ? '🌿' :
                         idx % 6 === 1 ? '🌳' :
                         idx % 6 === 2 ? '🌸' :
                         idx % 6 === 3 ? '🌺' :
                         idx % 6 === 4 ? '🌻' : '🌼'}
                      </span>
                    </div>
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="text-xl font-bold text-gray-800 group-hover:text-emerald-600 transition-colors">
                        {plant.name}
                      </h4>
                      <button
                        onClick={() => toggleFavorite(plant)}
                        className="text-red-500 hover:text-red-600 transition-colors p-1"
                      >
                        {favorites.some(fav => fav.name === plant.name) ? '❤️' : '🤍'}
                      </button>
                    </div>
                    <p className="text-sm text-gray-500 italic mb-2">{plant.latin}</p>
                    
                    {/* NEW TEMPERATURE DISPLAY */}
                    <div className="flex items-center gap-2 text-sm text-amber-600 font-bold mb-3 bg-amber-50 w-fit px-3 py-1 rounded-full">
                      <Thermometer size={14} /> {plant.temp}
                    </div>

                    <p className="text-gray-700 text-sm leading-relaxed border-t border-gray-200 pt-3">
                      <span className="font-semibold text-emerald-600">✓</span> {plant.benefit}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Additional Features */}
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl shadow-xl p-8 mb-8 text-white">
              <h3 className="text-2xl font-bold mb-6 text-center">🛠️ Fitur Tambahan</h3>
              <div className="grid md:grid-cols-3 gap-4">
                <button
                  onClick={() => setShowCalendar(true)}
                  className="bg-white/20 backdrop-blur-sm rounded-xl p-4 hover:bg-white/30 transition-all duration-300 text-center group"
                >
                  <div className="text-3xl mb-2">📅</div>
                  <h4 className="font-bold mb-1">Kalender Tanam</h4>
                  <p className="text-sm opacity-90">Jadwal perawatan & panen</p>
                </button>
                <button
                  onClick={() => setShowCostCalculator(true)}
                  className="bg-white/20 backdrop-blur-sm rounded-xl p-4 hover:bg-white/30 transition-all duration-300 text-center group"
                >
                  <div className="text-3xl mb-2">💰</div>
                  <h4 className="font-bold mb-1">Kalkulator Biaya</h4>
                  <p className="text-sm opacity-90">Estimasi modal & keuntungan</p>
                </button>
                <button
                  onClick={() => setSelectedPlant(result.plants[Math.floor(Math.random() * result.plants.length)])}
                  className="bg-white/20 backdrop-blur-sm rounded-xl p-4 hover:bg-white/30 transition-all duration-300 text-center group"
                >
                  <div className="text-3xl mb-2">🎲</div>
                  <h4 className="font-bold mb-1">Tanaman Acak</h4>
                  <p className="text-sm opacity-90">Rekomendasi spontan</p>
                </button>
                <button
                  onClick={() => setShowSeasonalTips(true)}
                  className="bg-white/20 backdrop-blur-sm rounded-xl p-4 hover:bg-white/30 transition-all duration-300 text-center group"
                >
                  <div className="text-3xl mb-2">🌤️</div>
                  <h4 className="font-bold mb-1">Tips Musiman</h4>
                  <p className="text-sm opacity-90">Perawatan berdasarkan musim</p>
                </button>
                <button
                  onClick={() => setShowReminders(true)}
                  className="bg-white/20 backdrop-blur-sm rounded-xl p-4 hover:bg-white/30 transition-all duration-300 text-center group"
                >
                  <div className="text-3xl mb-2">⏰</div>
                  <h4 className="font-bold mb-1">Pengingat</h4>
                  <p className="text-sm opacity-90">Jadwal perawatan harian</p>
                </button>
                <button
                  onClick={() => setShowCommunity(true)}
                  className="bg-white/20 backdrop-blur-sm rounded-xl p-4 hover:bg-white/30 transition-all duration-300 text-center group"
                >
                  <div className="text-3xl mb-2">👥</div>
                  <h4 className="font-bold mb-1">Komunitas</h4>
                  <p className="text-sm opacity-90">Berbagi pengalaman</p>
                </button>
              </div>
            </div>

            {/* Feature Modals */}
            {/* Calendar Modal */}
            {showCalendar && (
              <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                <div className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                  <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white p-6 rounded-t-3xl">
                    <div className="flex justify-between items-center">
                      <h2 className="text-3xl font-bold">📅 Kalender Tanam</h2>
                      <button
                        onClick={() => setShowCalendar(false)}
                        className="text-white hover:text-gray-200 text-2xl"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                  <div className="p-8">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="bg-emerald-50 rounded-xl p-6">
                        <h3 className="text-xl font-bold text-emerald-800 mb-4">🌱 Tahap Penanaman</h3>
                        <div className="space-y-3">
                          <div className="flex items-center gap-3">
                            <span className="bg-emerald-200 text-emerald-800 px-3 py-1 rounded-full text-sm font-bold">Minggu 1-2</span>
                            <span className="text-gray-700">Persiapan lahan & penanaman bibit</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="bg-emerald-200 text-emerald-800 px-3 py-1 rounded-full text-sm font-bold">Minggu 3-4</span>
                            <span className="text-gray-700">Penyiraman intensif & pemupukan awal</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="bg-emerald-200 text-emerald-800 px-3 py-1 rounded-full text-sm font-bold">Bulan 2-3</span>
                            <span className="text-gray-700">Perawatan rutin & pengendalian hama</span>
                          </div>
                        </div>
                      </div>
                      <div className="bg-blue-50 rounded-xl p-6">
                        <h3 className="text-xl font-bold text-blue-800 mb-4">🌾 Jadwal Panen</h3>
                        <div className="space-y-3">
                          <div className="flex items-center gap-3">
                            <span className="bg-blue-200 text-blue-800 px-3 py-1 rounded-full text-sm font-bold">3-4 Bulan</span>
                            <span className="text-gray-700">Tanaman sayur & herbal</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="bg-blue-200 text-blue-800 px-3 py-1 rounded-full text-sm font-bold">6-12 Bulan</span>
                            <span className="text-gray-700">Buah-buahan kecil</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="bg-blue-200 text-blue-800 px-3 py-1 rounded-full text-sm font-bold">1-3 Tahun</span>
                            <span className="text-gray-700">Pohon produktif</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Cost Calculator Modal */}
            {showCostCalculator && (
              <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                  <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white p-6 rounded-t-3xl">
                    <div className="flex justify-between items-center">
                      <h2 className="text-3xl font-bold">💰 Kalkulator Biaya</h2>
                      <button
                        onClick={() => setShowCostCalculator(false)}
                        className="text-white hover:text-gray-200 text-2xl"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                  <div className="p-8">
                    <div className="space-y-6">
                      <div>
                        <label className="block text-gray-700 font-semibold mb-2">Luas Lahan (m²)</label>
                        <input
                          type="number"
                          value={gardenSize}
                          onChange={(e) => setGardenSize(e.target.value)}
                          className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-emerald-500 focus:ring-4 focus:ring-emerald-200"
                          placeholder="Masukkan luas lahan"
                        />
                      </div>
                      <div>
                        <label className="block text-gray-700 font-semibold mb-2">Modal Awal (Rp)</label>
                        <input
                          type="number"
                          value={budget}
                          onChange={(e) => setBudget(e.target.value)}
                          className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-emerald-500 focus:ring-4 focus:ring-emerald-200"
                          placeholder="Masukkan estimasi modal"
                        />
                      </div>
                      {gardenSize && budget && (
                        <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6">
                          <h3 className="text-xl font-bold text-green-800 mb-4">📊 Estimasi Biaya per m²</h3>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="text-center">
                              <p className="text-2xl font-bold text-green-600">Rp {(parseInt(budget) / parseInt(gardenSize)).toLocaleString()}</p>
                              <p className="text-sm text-gray-600">Biaya per m²</p>
                            </div>
                            <div className="text-center">
                              <p className="text-2xl font-bold text-blue-600">Rp {(parseInt(budget) * 1.5).toLocaleString()}</p>
                              <p className="text-sm text-gray-600">Potensi keuntungan</p>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Random Plant Modal */}
            {selectedPlant && (
              <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full">
                  <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white p-6 rounded-t-3xl">
                    <div className="flex justify-between items-center">
                      <h2 className="text-2xl font-bold">🎲 Tanaman Acak</h2>
                      <button
                        onClick={() => setSelectedPlant(null)}
                        className="text-white hover:text-gray-200 text-2xl"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                  <div className="p-8 text-center">
                    <div className="bg-gradient-to-br from-emerald-100 to-green-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                      <span className="text-4xl">🌱</span>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">{selectedPlant.name}</h3>
                    <p className="text-gray-500 italic mb-4">{selectedPlant.latin}</p>
                    <div className="flex items-center justify-center gap-2 text-sm text-amber-600 font-bold mb-4 bg-amber-50 w-fit mx-auto px-3 py-1 rounded-full">
                      <Thermometer size={14} /> {selectedPlant.temp}
                    </div>
                    <p className="text-gray-700">{selectedPlant.benefit}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Seasonal Tips Modal */}
            {showSeasonalTips && (
              <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                <div className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                  <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white p-6 rounded-t-3xl">
                    <div className="flex justify-between items-center">
                      <h2 className="text-3xl font-bold">🌤️ Tips Musiman</h2>
                      <button
                        onClick={() => setShowSeasonalTips(false)}
                        className="text-white hover:text-gray-200 text-2xl"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                  <div className="p-8">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="bg-yellow-50 rounded-xl p-6">
                        <h3 className="text-xl font-bold text-yellow-800 mb-4">☀️ Musim Kemarau</h3>
                        <ul className="space-y-2 text-gray-700">
                          <li>• Tingkatkan frekuensi penyiraman</li>
                          <li>• Gunakan mulsa untuk menahan kelembaban</li>
                          <li>• Berikan naungan tambahan untuk tanaman muda</li>
                          <li>• Perhatikan tanda-tanda kekeringan</li>
                        </ul>
                      </div>
                      <div className="bg-blue-50 rounded-xl p-6">
                        <h3 className="text-xl font-bold text-blue-800 mb-4">🌧️ Musim Hujan</h3>
                        <ul className="space-y-2 text-gray-700">
                          <li>• Pastikan drainase baik untuk menghindari genangan</li>
                          <li>• Kurangi frekuensi pemupukan</li>
                          <li>• Waspada terhadap penyakit jamur</li>
                          <li>• Perkuat penyangga tanaman tinggi</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Reminders Modal */}
            {showReminders && (
              <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full">
                  <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white p-6 rounded-t-3xl">
                    <div className="flex justify-between items-center">
                      <h2 className="text-3xl font-bold">⏰ Pengingat Perawatan</h2>
                      <button
                        onClick={() => setShowReminders(false)}
                        className="text-white hover:text-gray-200 text-2xl"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                  <div className="p-8">
                    <div className="space-y-4">
                      <div className="flex items-center gap-4 p-4 bg-green-50 rounded-xl">
                        <span className="text-2xl">💧</span>
                        <div>
                          <h4 className="font-bold text-green-800">Penyiraman Pagi</h4>
                          <p className="text-sm text-gray-600">Setiap pagi pukul 6:00 - 8:00</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 p-4 bg-blue-50 rounded-xl">
                        <span className="text-2xl">🌱</span>
                        <div>
                          <h4 className="font-bold text-blue-800">Pemupukan</h4>
                          <p className="text-sm text-gray-600">2 kali seminggu, pagi atau sore</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 p-4 bg-yellow-50 rounded-xl">
                        <span className="text-2xl">🔍</span>
                        <div>
                          <h4 className="font-bold text-yellow-800">Pemeriksaan Hama</h4>
                          <p className="text-sm text-gray-600">Setiap hari saat penyiraman</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 p-4 bg-purple-50 rounded-xl">
                        <span className="text-2xl">✂️</span>
                        <div>
                          <h4 className="font-bold text-purple-800">Pemangkasan</h4>
                          <p className="text-sm text-gray-600">1 kali seminggu untuk tanaman rambat</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Community Modal */}
            {showCommunity && (
              <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                <div className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                  <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white p-6 rounded-t-3xl">
                    <div className="flex justify-between items-center">
                      <h2 className="text-3xl font-bold">👥 Komunitas Ruang Tanam</h2>
                      <button
                        onClick={() => setShowCommunity(false)}
                        className="text-white hover:text-gray-200 text-2xl"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                  <div className="p-8">
                    <div className="text-center mb-8">
                      <p className="text-gray-600 mb-6">Bergabunglah dengan komunitas urban farming Indonesia</p>
                      <div className="grid md:grid-cols-3 gap-4">
                        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6">
                          <div className="text-3xl mb-3">🌱</div>
                          <h4 className="font-bold text-green-800 mb-2">Forum Diskusi</h4>
                          <p className="text-sm text-gray-600">Berbagi tips dan pengalaman bertanam</p>
                        </div>
                        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6">
                          <div className="text-3xl mb-3">📚</div>
                          <h4 className="font-bold text-blue-800 mb-2">Tutorial</h4>
                          <p className="text-sm text-gray-600">Panduan lengkap untuk pemula</p>
                        </div>
                        <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl p-6">
                          <div className="text-3xl mb-3">🤝</div>
                          <h4 className="font-bold text-purple-800 mb-2">Kolaborasi</h4>
                          <p className="text-sm text-gray-600">Proyek bersama komunitas</p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-xl p-6 text-center">
                      <h3 className="text-xl font-bold mb-2">Segera Hadir!</h3>
                      <p>Fitur komunitas sedang dalam pengembangan. Nantikan update selanjutnya!</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Favorites Section */}
            {favorites.length > 0 && (
              <div className="bg-gradient-to-r from-pink-50 to-rose-50 rounded-3xl shadow-xl p-8 mb-8 border-2 border-pink-200">
                <h3 className="text-2xl font-bold text-pink-800 mb-6 flex items-center gap-3">
                  <span className="text-3xl">❤️</span>
                  Tanaman Favorit Anda ({favorites.length})
                </h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {favorites.map((plant, idx) => (
                    <div key={idx} className="bg-white rounded-xl p-4 border border-pink-100 shadow-sm">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-bold text-gray-800">{plant.name}</h4>
                        <button
                          onClick={() => toggleFavorite(plant)}
                          className="text-red-500 hover:text-red-600 transition-colors"
                        >
                          ❤️
                        </button>
                      </div>
                      <p className="text-sm text-gray-600 italic">{plant.latin}</p>
                      <p className="text-sm text-gray-700 mt-1">{plant.benefit}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Back Button */}
            <div className="text-center">
              <button
                onClick={resetForm}
                className="bg-gradient-to-r from-gray-600 to-gray-700 text-white px-12 py-5 rounded-2xl text-xl font-bold
                         hover:from-gray-700 hover:to-gray-800 transform hover:scale-105 active:scale-95
                         transition-all duration-300 shadow-lg hover:shadow-2xl inline-flex items-center gap-3"
              >
                <ArrowRight className="rotate-180" size={24} />
                Cari Solusi Lain
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="relative z-10 bg-gradient-to-r from-gray-800 to-gray-900 text-white py-8 mt-16">
        <div className="container mx-auto px-4 text-center">
          <p className="text-lg mb-2">🌿 Ruang Tanam - Wujudkan Kota Hijau Berkelanjutan</p>
          <p className="text-gray-400 text-sm">Mengatasi Erosi & Melestarikan Ekosistem Lokal</p>
        </div>
      </footer>
    </div>
  );
};

export default RuangTanam;