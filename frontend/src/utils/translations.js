export const translations = {
  id: {
    // Header
    search: 'Cari video...',
    
    // Sidebar
    home: 'Beranda',
    trending: 'Trending',
    watchLater: 'Tonton Nanti',
    likedVideos: 'Video Disukai',
    autoplay: 'Putar Otomatis',
    allCategories: 'Semua Kategori',
    
    // Categories
    all: 'Semua',
    doraemon: 'Doraemon',
    shinChan: 'Crayon Shin-chan',
    hattori: 'Ninja Hattori-kun',
    maruko: 'Chibi Maruko-chan',
    
    // Video
    views: 'tayangan',
    episode: 'Episode',
    category: 'Kategori',
    description: 'Deskripsi',
    comments: 'Komentar',
    addComment: 'Tambahkan komentar...',
    postComment: 'Posting',
    cancel: 'Batal',
    previous: 'Sebelumnya',
    next: 'Selanjutnya',
    upNext: 'Selanjutnya',
    
    // Auth
    login: 'Masuk',
    register: 'Daftar',
    logout: 'Keluar',
    email: 'Email',
    password: 'Kata Sandi',
    confirmPassword: 'Konfirmasi Kata Sandi',
    username: 'Nama Pengguna',
    dontHaveAccount: 'Belum punya akun?',
    alreadyHaveAccount: 'Sudah punya akun?',
    
    // Profile
    profile: 'Profil',
    editProfile: 'Edit Profil',
    myVideos: 'Video Saya',
    settings: 'Pengaturan',
    
    // Footer
    follow: 'Ikuti',
    support: 'Dukungan',
    links: 'Tautan',
    about: 'Tentang',
    terms: 'Ketentuan',
    privacy: 'Privasi',
    disclaimer: 'Penafian',
    copyright: '© 2025 ShinDora Nesub. Hak cipta dilindungi.',
    
    // Pages
    aboutTitle: 'Tentang ShinDora Nesub',
    aboutContent: 'ShinDora Nesub adalah platform streaming anime favorit Anda dengan subtitle Indonesia berkualitas tinggi. Kami menyediakan berbagai anime klasik seperti Doraemon, Crayon Shin-chan, dan banyak lagi.',
    termsTitle: 'Ketentuan Layanan',
    privacyTitle: 'Kebijakan Privasi',
    disclaimerTitle: 'Penafian',
  },
  en: {
    // Header
    search: 'Search video...',
    
    // Sidebar
    home: 'Home',
    trending: 'Trending',
    watchLater: 'Watch Later',
    likedVideos: 'Liked Videos',
    autoplay: 'Autoplay',
    allCategories: 'All Categories',
    
    // Categories
    all: 'All',
    doraemon: 'Doraemon',
    shinChan: 'Crayon Shin-chan',
    hattori: 'Ninja Hattori-kun',
    maruko: 'Chibi Maruko-chan',
    
    // Video
    views: 'views',
    episode: 'Episode',
    category: 'Category',
    description: 'Description',
    comments: 'Comments',
    addComment: 'Add a comment...',
    postComment: 'Post',
    cancel: 'Cancel',
    previous: 'Previous',
    next: 'Next',
    upNext: 'Up Next',
    
    // Auth
    login: 'Login',
    register: 'Register',
    logout: 'Logout',
    email: 'Email',
    password: 'Password',
    confirmPassword: 'Confirm Password',
    username: 'Username',
    dontHaveAccount: "Don't have an account?",
    alreadyHaveAccount: 'Already have an account?',
    
    // Profile
    profile: 'Profile',
    editProfile: 'Edit Profile',
    myVideos: 'My Videos',
    settings: 'Settings',
    
    // Footer
    follow: 'Follow',
    support: 'Support',
    links: 'Links',
    about: 'About',
    terms: 'Terms',
    privacy: 'Privacy',
    disclaimer: 'Disclaimer',
    copyright: '© 2025 ShinDora Nesub. All rights reserved.',
    
    // Pages
    aboutTitle: 'About ShinDora Nesub',
    aboutContent: 'ShinDora Nesub is your favorite anime streaming platform with high-quality Indonesian subtitles. We provide various classic anime such as Doraemon, Crayon Shin-chan, and more.',
    termsTitle: 'Terms of Service',
    privacyTitle: 'Privacy Policy',
    disclaimerTitle: 'Disclaimer',
  }
};

export const t = (key, lang = 'id') => {
  return translations[lang][key] || key;
};