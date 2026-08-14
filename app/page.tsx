import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-800">
      <header className="sticky top-0 z-50 bg-white border-b border-gray-100 px-10 lg:px-16 py-5 flex items-center justify-between">
        <div className="flex items-center gap-10">
          <Image
            src="/images/logo.svg"
            alt="Logo"
            width={60}
            height={40}
            className="object-contain"
          />
          <nav className="hidden md:flex items-center gap-7 text-gray-600 font-medium text-sm">
            <Link href="#" className="hover:text-[#9B0A26] transition-colors">Sewa Lapangan</Link>
            <Link href="#" className="hover:text-[#9B0A26] transition-colors">Main Bareng</Link>
            <Link href="#" className="hover:text-[#9B0A26] transition-colors">Partner With Us</Link>
            <Link href="#" className="hover:text-[#9B0A26] transition-colors">Blog</Link>
          </nav>
        </div>

        <div className="flex items-center gap-5 text-sm">
          <div className="relative flex items-center cursor-pointer p-1">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5 text-gray-700">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
            </svg>
            <span className="absolute -top-1.5 -right-2 bg-[#9B0A26] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
              0
            </span>
          </div>

          <div className="h-4 w-px bg-gray-300" />

          <Link href="#" className="text-gray-700 font-medium hover:text-[#9B0A26] transition-colors px-1">
            Masuk
          </Link>
          <Link href="#" className="bg-[#9B0A26] text-white font-medium px-5 py-2 rounded-xl hover:bg-[#7e081f] transition-colors">
            Daftar
          </Link>

          <button className="flex items-center gap-1 text-gray-700 font-medium ml-1">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-4 h-4 text-gray-700">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m-17.432 0A8.959 8.959 0 0 1 3 12c0-.778.099-1.533.284-2.253" />
            </svg>
            <span className="text-xs font-semibold">ID</span>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-3.5 h-3.5 text-gray-500">
              <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
            </svg>
          </button>
        </div>
      </header>

      <section className="relative w-full h-screen min-h-150 flex items-center justify-start bg-black">
        <Image
          src="/images/bg1.jpg"
          alt="Field Background"
          fill
          priority
          className="object-cover object-center opacity-75"
        />
        <div className="absolute inset-0 bg-black/35" />

        <div className="relative z-10 w-full px-8 md:px-20 lg:px-28 text-white max-w-2xl pb-24">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.12] mb-4">
            Super Sport <br /> Community App
          </h1>
          <p className="text-sm sm:text-base text-gray-100 leading-relaxed mb-8 font-normal">
            Platform all-in-one untuk sewa lapangan, cari lawan sparring, atau
            cari kawan main bareng. Olahraga makin mudah dan menyenangkan!
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a href="#" className="flex items-center gap-3 bg-white text-black px-4 py-2 rounded-xl hover:bg-gray-100 transition-all shadow-md">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#EA4335" d="M3.609 1.814L13.792 12 3.61 22.186c-.367-.327-.61-.806-.61-1.344V3.158c0-.538.243-1.017.61-1.344z" />
                <path fill="#FBBC04" d="M17.458 8.334l-3.666 3.666 3.666 3.666 4.148-2.37c.75-.429.75-1.533 0-1.962l-4.148-2.999z" />
                <path fill="#4285F4" d="M3.609 1.814l10.183 10.186 3.666-3.666L5.341.67C4.697.302 3.96.671 3.609 1.814z" />
                <path fill="#34A853" d="M3.609 22.186c.351 1.143 1.088 1.512 1.732 1.144l12.117-7.664-3.666-3.666L3.609 22.186z" />
              </svg>
              <div className="text-left">
                <p className="text-[9px] font-semibold uppercase leading-none text-gray-600">Get it on</p>
                <p className="text-xs font-bold leading-tight text-gray-900">Google Play</p>
              </div>
            </a>

            <a href="#" className="flex items-center gap-3 bg-white text-black px-4 py-2 rounded-xl hover:bg-gray-100 transition-all shadow-md">
              <svg className="w-5 h-5 fill-black" viewBox="0 0 24 24">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.32c.67-.82 1.12-1.96.99-3.1-.97.04-2.15.65-2.85 1.47-.62.72-1.16 1.88-.98 3.01 1.09.08 2.2-.56 2.84-1.38z" />
              </svg>
              <div className="text-left">
                <p className="text-[9px] font-semibold leading-none text-gray-600">Download on the</p>
                <p className="text-xs font-bold leading-tight text-gray-900">App Store</p>
              </div>
            </a>
          </div>
        </div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[92%] max-w-6xl bg-[#9B0A26] rounded-2xl p-3 shadow-2xl z-20 text-white">
          <div className="flex flex-col md:flex-row items-center justify-between gap-2">
            <div className="flex items-center gap-3 w-full md:w-1/3 px-3 py-1 cursor-pointer">
              <div className="p-2.5 bg-black/20 rounded-xl flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5 text-white">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z" />
                </svg>
              </div>
              <div className="text-left flex-1">
                <p className="text-[11px] font-bold text-gray-200">Aktivitas</p>
                <div className="flex items-center justify-between pr-2">
                  <span className="text-xs text-gray-300">Pilih Aktivitas</span>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-3.5 h-3.5 text-gray-300">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                  </svg>
                </div>
              </div>
              <div className="hidden md:block h-8 w-px bg-white/20 ml-auto" />
            </div>

            <div className="flex items-center gap-3 w-full md:w-1/3 px-3 py-1 cursor-pointer">
              <div className="p-2.5 bg-black/20 rounded-xl flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5 text-white">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                </svg>
              </div>
              <div className="text-left flex-1">
                <p className="text-[11px] font-bold text-gray-200">Lokasi</p>
                <p className="text-xs text-gray-300">Pilih Kota</p>
              </div>
              <div className="hidden md:block h-8 w-px bg-white/20 ml-auto" />
            </div>

            <div className="flex items-center gap-3 w-full md:w-1/3 px-3 py-1 cursor-pointer">
              <div className="p-2.5 bg-black/20 rounded-xl flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5 text-white">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a5.97 5.97 0 0 0-.942 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z" />
                </svg>
              </div>
              <div className="text-left flex-1">
                <p className="text-[11px] font-bold text-gray-200">Cabang Olahraga</p>
                <div className="flex items-center justify-between pr-2">
                  <span className="text-xs text-gray-300">Pilih Cabang Olahraga</span>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-3.5 h-3.5 text-gray-300">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                  </svg>
                </div>
              </div>
            </div>

            <button className="w-full md:w-auto bg-white text-[#9B0A26] font-bold text-xs px-6 py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-gray-100 transition-colors shadow-md cursor-pointer whitespace-nowrap">
              <span>Temukan</span>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      <section className="w-full bg-white px-8 md:px-20 lg:px-28 py-16 text-gray-800">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 pb-16 border-b border-gray-100">
          <div className="flex flex-wrap items-center gap-6 md:gap-8">
            <div>
              <h3 className="text-2xl md:text-3xl font-extrabold text-gray-900">900.000+</h3>
              <p className="text-xs text-gray-500 font-medium">Pengguna</p>
            </div>

            <div className="hidden md:block h-10 w-px bg-gray-200" />

            <div>
              <h3 className="text-2xl md:text-3xl font-extrabold text-gray-900">100+</h3>
              <p className="text-xs text-gray-500 font-medium">Kota</p>
            </div>

            <div className="hidden md:block h-10 w-px bg-gray-200" />

            <div>
              <h3 className="text-2xl md:text-3xl font-extrabold text-gray-900">2.000+</h3>
              <p className="text-xs text-gray-500 font-medium">Fasilitas Olahraga</p>
            </div>

            <div className="hidden md:block h-10 w-px bg-gray-200" />

            <div>
              <h3 className="text-2xl md:text-3xl font-extrabold text-gray-900">6.800+</h3>
              <p className="text-xs text-gray-500 font-medium">Lapangan Tersedia</p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-y-3 gap-x-6 text-xs text-gray-600 font-medium">
            <div><span className="font-bold text-gray-900">3.700+</span> Lapangan Padel</div>
            <div><span className="font-bold text-gray-900">200+</span> Lapangan Mini Soccer</div>
            <div><span className="font-bold text-gray-900">400+</span> Lapangan Tennis</div>
            <div><span className="font-bold text-gray-900">1.400+</span> Lapangan Badminton</div>
            <div><span className="font-bold text-gray-900">200+</span> Lapangan Futsal</div>
            <div><span className="font-bold text-gray-900">100+</span> Lapangan Pickleball</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-16">
          <div className="lg:col-span-5 flex flex-col items-start">
            <div className="flex items-center gap-2 mb-6">
              <button className="bg-[#9B0A26] text-white px-5 py-2 rounded-full text-xs font-bold tracking-wider cursor-pointer">
                PEMILIK LAPANGAN
              </button>
              <button className="bg-gray-100 text-gray-500 px-5 py-2 rounded-full text-xs font-bold tracking-wider hover:bg-gray-200 transition-colors cursor-pointer">
                PENYEWA
              </button>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-extrabold text-gray-900 leading-[1.2] mb-5">
              Kelola venue lebih praktis <br className="hidden sm:block" />
              dan menguntungkan.
            </h2>

            <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-8">
              Waktunya buat venue anda lebih dari sekadar venue. Semuanya dimulai
              dengan pengelolaan yang simpel, fleksibel, dan profitable lewat AYO
              Venue Management.
            </p>

            <Link
              href="#"
              className="inline-flex items-center gap-2 text-[#9B0A26] font-bold text-sm border-b-2 border-[#9B0A26] pb-1 hover:opacity-80 transition-opacity"
            >
              <span>Lihat Selengkapnya</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2.5"
                stroke="currentColor"
                className="w-4 h-4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                />
              </svg>
            </Link>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-4">
              <div className="relative w-full h-32 sm:h-36 rounded-2xl overflow-hidden shadow-sm">
                <Image
                  src="/images/venue1.jpg"
                  alt="Venue Indoor Tennis"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative w-full h-48 sm:h-56 rounded-2xl overflow-hidden shadow-sm">
                <Image
                  src="/images/venue2.jpg"
                  alt="Venue Soccer Field"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative w-full h-32 sm:h-36 rounded-2xl overflow-hidden shadow-sm">
                <Image
                  src="/images/venue3.jpg"
                  alt="Venue Aerial Court"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <div className="relative w-full h-28 sm:h-32 rounded-2xl overflow-hidden shadow-sm">
                <Image
                  src="/images/venue4.jpg"
                  alt="Venue Pink Padel"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative w-full h-52 sm:h-60 rounded-2xl overflow-hidden shadow-sm">
                <Image
                  src="/images/venue5.jpg"
                  alt="Venue Basketball Court"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative w-full h-32 sm:h-36 rounded-2xl overflow-hidden shadow-sm">
                <Image
                  src="/images/venue6.jpg"
                  alt="Venue Badminton Court"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-white px-8 md:px-20 lg:px-28 py-16 md:py-24 text-gray-800 border-t border-gray-100">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center max-w-7xl mx-auto">

          <div className="lg:col-span-6 relative flex items-center justify-center py-6 min-h-95 sm:min-h-120">
            <div className="absolute w-70 h-70 sm:w-105 sm:h-105 border border-[#9B0A26] rounded-full opacity-20 pointer-events-none" />
            <div className="absolute w-50 h-50 sm:w-[320px] sm:h-80 border border-[#9B0A26] rounded-full opacity-40 pointer-events-none" />
            <div className="absolute w-40 h-40 sm:w-62.5 sm:h-62.5 bg-[#9B0A26] rounded-full pointer-events-none" />

            <div className="relative z-10 w-60 sm:w-70 drop-shadow-2xl">
              <Image
                src="/images/hp-ayo2.png"
                alt="Aplikasi AYO Sparring Screen"
                width={280}
                height={560}
                className="w-full h-auto object-contain rounded-[36px]"
                priority
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center">
            <span className="text-[#9B0A26] text-xs font-bold tracking-[0.15em] uppercase mb-3">
              TEMUKAN LAWAN SPARRING
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-extrabold text-gray-900 leading-[1.2] mb-5">
              Cari lawan sparring hanya <br className="hidden sm:block" />
              dalam ketukan jari.
            </h2>

            <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-8">
              Kini kamu ga perlu pusing-pusing cari lawan sparring. Dapatkan teman dan
              lawan baru dengan mudah tiap minggunya hanya di Aplikasi AYO!
            </p>

            <ul className="space-y-4 mb-10 text-sm sm:text-base font-medium text-gray-800">
              <li className="flex items-center gap-3">
                <div className="bg-[#9B0A26] text-white p-1 rounded-full flex items-center justify-center shrink-0 w-5 h-5">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-3.5 w-3.5 stroke-3"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </div>
                <span>Lebih dari 39.000 tim terdaftar sebagai lawan main.</span>
              </li>

              <li className="flex items-center gap-3">
                <div className="bg-[#9B0A26] text-white p-1 rounded-full flex items-center justify-center shrink-0 w-5 h-5">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-3.5 w-3.5 stroke-3"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </div>
                <span>Mencakup tim dari seluruh wilayah di Indonesia.</span>
              </li>
            </ul>

            <div className="flex items-center gap-6">
              <div className="text-sm font-bold tracking-wider">
                <span className="text-[#9B0A26]">01</span>
                <span className="text-gray-300 mx-1">/</span>
                <span className="text-gray-300">02</span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  aria-label="Previous slide"
                  className="text-gray-300 hover:text-[#9B0A26] transition-colors p-1"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="2.5"
                    stroke="currentColor"
                    className="w-5 h-5"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
                  </svg>
                </button>

                <button
                  type="button"
                  aria-label="Next slide"
                  className="text-[#9B0A26] hover:opacity-80 transition-opacity p-1"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="2.5"
                    stroke="currentColor"
                    className="w-5 h-5"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

        </div>
      </section>
      <section className="w-full bg-white px-8 md:px-20 lg:px-28 py-16 md:py-24 text-gray-800 text-center border-t border-gray-100">
        <div className="max-w-6xl mx-auto">

          <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-extrabold text-gray-900 leading-tight mb-4">
            Cari kompetisi terbaik untuk tim Anda!
          </h2>

          <p className="text-gray-600 text-sm sm:text-base max-w-3xl mx-auto leading-relaxed mb-8">
            Ikuti berbagai pilihan kompetisi dari AYO Indonesia dan operator kompetisi lainnya. Rasakan keseruan silaturahmi di lapangan bersama ribuan tim amatir lainnya sekarang juga!
          </p>

          <div className="inline-flex items-center gap-2 bg-gray-100/70 p-1.5 rounded-full mb-12">
            <button
              type="button"
              className="bg-[#9B0A26] text-white px-6 py-2 rounded-full text-xs font-bold tracking-wider cursor-pointer shadow-sm transition-all"
            >
              PESERTA
            </button>
            <button
              type="button"
              className="text-gray-400 hover:text-gray-600 px-6 py-2 rounded-full text-xs font-bold tracking-wider cursor-pointer transition-colors"
            >
              OPERATOR KOMPETISI
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="relative w-full h-56 sm:h-64 rounded-2xl overflow-hidden shadow-sm group">
              <Image
                src="/images/new_kompetisi_home1.png"
                alt="Kompetisi Tennis"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            <div className="relative w-full h-56 sm:h-64 rounded-2xl overflow-hidden shadow-sm group">
              <Image
                src="/images/new_kompetisi_home2.png"
                alt="Kompetisi Sepakbola Liga AYO"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            <div className="relative w-full h-56 sm:h-64 rounded-2xl overflow-hidden shadow-sm group">
              <Image
                src="/images/new_kompetisi_home3.png"
                alt="Kompetisi Badminton"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
          </div>

          <div className="flex justify-center">
            <Link
              href="#"
              className="inline-flex items-center gap-2 text-[#9B0A26] font-bold text-sm border-b-2 border-[#9B0A26] pb-1 hover:opacity-80 transition-opacity"
            >
              <span>Lihat Kompetisi Terdaftar</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2.5"
                stroke="currentColor"
                className="w-4 h-4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      <section className="w-full bg-white px-8 md:px-20 lg:px-28 py-16 md:py-24 text-gray-800 border-t border-gray-100">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center max-w-7xl mx-auto">

          <div className="lg:col-span-6 flex justify-center items-center py-8">
            {/* Container Gambar (Polos Tanpa Pinggiran) */}
            <div className="relative w-57.5 sm:w-70 h-37.5 sm:h-45">
              <Image
                src="/images/bola.png"
                alt="Komunitas AYO Indonesia"
                fill
                className="object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-6 flex flex-col justify-center">
            <span className="text-[#9B0A26] text-xs font-bold tracking-[0.15em] uppercase mb-3">
              AYO KOLABORASI
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-extrabold text-gray-900 leading-tight mb-4">
              Kenapa AYO Indonesia
            </h2>

            <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-8">
              Dengan AYO, merek Anda dapat terhubung dengan ratusan ribu penggemar olahraga di Indonesia.
            </p>

            <div className="space-y-6 mb-8">
              <div>
                <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-1">
                  Introduce
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                  Meningkatkan brand awareness kepada komunitas AYO Indonesia
                </p>
              </div>

              <div>
                <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-1">
                  Interact
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                  Melibatkan komunitas amatir dalam kampanye brand di media sosial dan event AYO Indonesia
                </p>
              </div>

              <div>
                <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-1">
                  Amplify
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                  Memperluas jangkauan brand kepada komunitas AYO melalui activation online dan offline yang terintegrasi.
                </p>
              </div>
            </div>

            <Link
              href="#"
              className="inline-flex items-center gap-2 text-[#9B0A26] font-bold text-sm border-b-2 border-[#9B0A26] pb-0.5 hover:opacity-80 transition-opacity w-fit"
            >
              <span>Selengkapnya</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2.5"
                stroke="currentColor"
                className="w-4 h-4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                />
              </svg>
            </Link>
          </div>

        </div>
      </section>
      <section className="w-full bg-white px-8 md:px-20 lg:px-28 py-16 md:py-24 text-gray-800 border-t border-gray-100">
        <div className="max-w-5xl mx-auto rounded-3xl overflow-hidden shadow-2xl bg-white border border-gray-100 grid grid-cols-1 md:grid-cols-12">

          <div className="md:col-span-5 bg-[#9B0A26] relative p-8 sm:p-12 flex items-center justify-center overflow-hidden min-h-55 md:min-h-85">
            <svg
              className="absolute inset-0 w-full h-full opacity-15 pointer-events-none object-cover"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 500 500"
              preserveAspectRatio="none"
            >
              <path
                d="M -100 100 Q 100 200 200 100 T 500 200"
                fill="none"
                stroke="white"
                strokeWidth="2"
              />
              <path
                d="M -100 180 Q 150 280 250 150 T 600 250"
                fill="none"
                stroke="white"
                strokeWidth="2"
              />
              <path
                d="M -50 260 Q 120 380 300 220 T 550 320"
                fill="none"
                stroke="white"
                strokeWidth="2"
              />
              <path
                d="M -100 340 Q 200 450 350 300 T 600 400"
                fill="none"
                stroke="white"
                strokeWidth="2"
              />
              <path
                d="M -50 420 Q 180 500 400 380 T 650 480"
                fill="none"
                stroke="white"
                strokeWidth="2"
              />
            </svg>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white z-10 text-center leading-tight">
              Apa kata Kawan AYO?
            </h2>
          </div>

          <div className="md:col-span-7 bg-white p-8 sm:p-12 flex flex-col justify-between relative">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-sm shrink-0">
                    <Image
                      src="/images/fotoopi.png"
                      alt="Opi Hovidin"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-base leading-snug">
                      Opi Hovidin
                    </h3>
                    <p className="text-xs text-gray-400 font-medium">
                      Backbone Indonesia
                    </p>
                  </div>
                </div>

                <span className="text-[#9B0A26] text-6xl font-serif font-bold leading-none select-none opacity-90 -mt-2">
                  ”
                </span>
              </div>

              <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-8">
                “AYO Indonesia membawa revolusi di kalangan penggemar olahraga.
                Aplikasi ini memudahkan pencarian aktivitas olahraga, mengembangkan
                komunitas olahraga, dan memesan tempat olahraga. Ini adalah
                ekosistem olahraga yang menyeluruh.”
              </p>
            </div>

            <div className="flex items-center gap-6 pt-2">
              <div className="text-sm font-bold tracking-wider">
                <span className="text-[#9B0A26]">01</span>
                <span className="text-gray-300 mx-1">/</span>
                <span className="text-gray-300">03</span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  aria-label="Previous testimonial"
                  className="text-gray-300 hover:text-[#9B0A26] transition-colors p-1"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="2.5"
                    stroke="currentColor"
                    className="w-4 h-4"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
                    />
                  </svg>
                </button>

                <button
                  type="button"
                  aria-label="Next testimonial"
                  className="text-[#9B0A26] hover:opacity-80 transition-opacity p-1"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="2.5"
                    stroke="currentColor"
                    className="w-4 h-4"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>

        </div>
      </section>

      <section className="w-full bg-white px-8 md:px-20 lg:px-28 py-16 text-gray-800">
        <div className="max-w-6xl mx-auto bg-[#9B0A26] rounded-3xl overflow-hidden relative shadow-xl p-8 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

          <div className="absolute top-6 left-12 sm:left-16 grid grid-cols-6 gap-2 opacity-90 pointer-events-none z-0">
            {[...Array(12)].map((_, i) => (
              <div key={i} className="w-1.5 h-1.5 bg-amber-400 rounded-full" />
            ))}
          </div>

          <div className="lg:col-span-5 relative z-10 flex justify-center lg:justify-start items-center pt-6 lg:pt-0">

            {/* WRAPPER UTAMA: Mengunci Foto + Aksesoris Garis & Titik Kuning */}
            <div className="relative w-full max-w-[280px] sm:max-w-[320px]">

              {/* 1. HIASAN TITIK-TITIK KUNING (Pojok Kiri Atas) */}
              <div className="absolute -top-7 -left-2 grid grid-cols-6 gap-1 z-0">
                {[...Array(18)].map((_, i) => (
                  <span key={i} className="w-1.5 h-1.5 bg-amber-400 rounded-full" />
                ))}
              </div>

              {/* 2. GARIS AKSEN KUNING (Di Belakang Frame Foto) */}
              <div className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 w-[105%] h-[105%] border-r-2 border-t-2 border-amber-400 rounded-tr-[70px] pointer-events-none z-0" />

              {/* 3. FRAME FOTO UTAMA */}
              <div className="relative z-10 w-full h-65 sm:h-75 rounded-tl-2xl rounded-tr-[60px] rounded-bl-2xl rounded-br-[70px] overflow-hidden shadow-2xl border-2 border-white/10 bg-red-950">
                <Image
                  src="/images/2-desktop.png"
                  alt="Pemain AYO.CO.ID"
                  fill
                  className="object-cover object-center"
                  priority
                />
              </div>

            </div>

          </div>

          <div className="lg:col-span-7 z-10 text-white flex flex-col items-start lg:pl-4">
            <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight mb-4">
              AYO, Temukan Kawan <br className="hidden sm:block" />
              Mainmu Sekarang!
            </h2>

            <p className="text-gray-100 text-sm sm:text-base leading-relaxed mb-8 max-w-xl font-normal">
              Puluhan ribu teman baru sudah menantimu di lapangan, yuk download Aplikasi AYO sekarang juga!
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#"
                className="flex items-center gap-3 bg-white text-black px-5 py-2.5 rounded-2xl hover:bg-gray-100 transition-all shadow-md"
              >
                <svg className="w-6 h-6" viewBox="0 0 24 24">
                  <path fill="#EA4335" d="M3.609 1.814L13.792 12 3.61 22.186c-.367-.327-.61-.806-.61-1.344V3.158c0-.538.243-1.017.61-1.344z" />
                  <path fill="#FBBC04" d="M17.458 8.334l-3.666 3.666 3.666 3.666 4.148-2.37c.75-.429.75-1.533 0-1.962l-4.148-2.999z" />
                  <path fill="#4285F4" d="M3.609 1.814l10.183 10.186 3.666-3.666L5.341.67C4.697.302 3.96.671 3.609 1.814z" />
                  <path fill="#34A853" d="M3.609 22.186c.351 1.143 1.088 1.512 1.732 1.144l12.117-7.664-3.666-3.666L3.609 22.186z" />
                </svg>
                <div className="text-left">
                  <p className="text-[9px] font-semibold uppercase leading-none text-gray-600">Get it on</p>
                  <p className="text-xs font-bold leading-tight text-gray-900">Google Play</p>
                </div>
              </a>

              <a
                href="#"
                className="flex items-center gap-3 bg-white text-black px-5 py-2.5 rounded-2xl hover:bg-gray-100 transition-all shadow-md"
              >
                <svg className="w-6 h-6 fill-black" viewBox="0 0 24 24">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.32c.67-.82 1.12-1.96.99-3.1-.97.04-2.15.65-2.85 1.47-.62.72-1.16 1.88-.98 3.01 1.09.08 2.2-.56 2.84-1.38z" />
                </svg>
                <div className="text-left">
                  <p className="text-[9px] font-semibold leading-none text-gray-600">Download on the</p>
                  <p className="text-xs font-bold leading-tight text-gray-900">App Store</p>
                </div>
              </a>
            </div>
          </div>

        </div>
      </section>

      <footer className="w-full bg-white text-gray-700 pt-16 pb-12 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-8 md:px-16 lg:px-20">

          <div className="mb-20">
            <h3 className="text-gray-400 text-xs font-bold tracking-[0.15em] uppercase mb-10">
              TELAH DILIPUT OLEH :
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 lg:gap-12 items-center justify-items-center opacity-40 grayscale hover:grayscale-0 transition-all duration-300">
              <div className="relative h-8 w-28 sm:w-32 flex items-center justify-center">
                <Image src="/images/bolanet-png.png" alt="Bola.net" fill className="object-contain" />
              </div>
              <div className="relative h-8 w-28 sm:w-32 flex items-center justify-center">
                <Image src="/images/kompas-png.png" alt="Kompas.id" fill className="object-contain" />
              </div>
              <div className="relative h-8 w-28 sm:w-32 flex items-center justify-center">
                <Image src="/images/dailysocial-png.png" alt="DailySocial.id" fill className="object-contain" />
              </div>
              <div className="relative h-8 w-28 sm:w-32 flex items-center justify-center">
                <Image src="/images/bolacom-png.png" alt="Bola.com" fill className="object-contain" />
              </div>
              <div className="relative h-8 w-28 sm:w-32 flex items-center justify-center">
                <Image src="/images/png-liputan6.png" alt="Liputan 6" fill className="object-contain" />
              </div>
              <div className="relative h-8 w-28 sm:w-32 flex items-center justify-center">
                <Image src="/images/png-kominfo.png" alt="Goal" fill className="object-contain" />
              </div>
              <div className="relative h-8 w-28 sm:w-32 flex items-center justify-center">
                <Image src="/images/png-suara.png" alt="Suara.com" fill className="object-contain" />
              </div>
              <div className="relative h-8 w-28 sm:w-32 flex items-center justify-center">
                <Image src="/images/png-hub.png" alt="Hub.id" fill className="object-contain" />
              </div>
              <div className="relative h-8 w-28 sm:w-32 flex items-center justify-center">
                <Image src="/images/png-goal.png" alt="Kominfo" fill className="object-contain" />
              </div>
              <div className="relative h-8 w-28 sm:w-32 flex items-center justify-center">
                <Image src="/images/png-soccerpedia.png" alt="Soccerpedia.id" fill className="object-contain" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 py-12 border-t border-gray-100">
            <div className="lg:col-span-4 flex flex-col justify-between">
              <div>
                <div className="mb-4">
                  <span className="text-[#9B0A26] font-black italic text-3xl tracking-tight">AYO</span>
                </div>
                <h4 className="font-bold text-gray-900 text-sm mb-3">PT Ayo Indonesia Maju</h4>
                <p className="text-gray-400 text-xs leading-relaxed max-w-xs">
                  Jl. Wahid Hasyim No. 10D <br />
                  Jakarta Pusat 10340 <br />
                  DKI Jakarta, Indonesia
                </p>
              </div>
            </div>

            <div className="lg:col-span-2">
              <h4 className="font-bold text-gray-900 text-sm mb-4">Perusahaan</h4>
              <ul className="space-y-2.5 text-xs font-medium text-gray-500">
                <li><Link href="#">Tentang</Link></li>
                <li><Link href="#">Kebijakan & Privasi</Link></li>
                <li><Link href="#">Syarat dan Ketentuan</Link></li>
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h4 className="font-bold text-gray-900 text-sm mb-4">Ekosistem</h4>
              <ul className="space-y-2.5 text-xs font-medium text-gray-500">
                <li><Link href="#">Main Bareng</Link></li>
                <li><Link href="#">Direktori Tim</Link></li>
                <li><Link href="#">Direktori Lapangan</Link></li>
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h4 className="font-bold text-gray-900 text-sm mb-4">Hubungi Kami</h4>
              <ul className="space-y-2.5 text-xs font-medium text-gray-500">
                <li><Link href="#">Kontak</Link></li>
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h4 className="font-bold text-gray-900 text-sm mb-4">Unduh Aplikasi</h4>
              <div className="flex items-center gap-3 text-gray-600">
                <Link href="#">Play Store</Link>
                <Link href="#">App Store</Link>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-center pt-8 border-t border-gray-100 gap-4">
            <p className="text-xs text-gray-400 font-medium">© 2026 AYO Indonesia All Right Reserved</p>
            <button type="button" className="border border-gray-200 rounded-full px-4 py-1.5 text-xs text-gray-600">
              Bahasa Indonesia
            </button>
          </div>

        </div>
      </footer>
    </div>
  );
}