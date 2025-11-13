import React from 'react';
import { useApp } from '../contexts/AppContext';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';

const InfoPage = ({ type }) => {
  const { language } = useApp();

  const content = {
    about: {
      id: {
        title: 'Tentang ShinDora Nesub',
        content: [
          'ShinDora Nesub adalah platform streaming anime favorit Anda dengan subtitle Indonesia berkualitas tinggi.',
          'Kami menyediakan berbagai anime klasik seperti Doraemon, Crayon Shin-chan, Ninja Hattori-kun, dan Chibi Maruko-chan dengan subtitle yang akurat dan mudah dipahami.',
          'Misi kami adalah memberikan pengalaman menonton anime terbaik untuk semua penggemar anime di Indonesia.',
          'Tim kami terdiri dari penerjemah dan editor profesional yang berdedikasi untuk memberikan subtitle berkualitas tinggi.',
        ],
      },
      en: {
        title: 'About ShinDora Nesub',
        content: [
          'ShinDora Nesub is your favorite anime streaming platform with high-quality Indonesian subtitles.',
          'We provide various classic anime such as Doraemon, Crayon Shin-chan, Ninja Hattori-kun, and Chibi Maruko-chan with accurate and easy-to-understand subtitles.',
          'Our mission is to provide the best anime viewing experience for all anime fans in Indonesia.',
          'Our team consists of professional translators and editors dedicated to providing high-quality subtitles.',
        ],
      },
    },
    terms: {
      id: {
        title: 'Ketentuan Layanan',
        content: [
          '1. Pengguna',
          'Dengan menggunakan layanan ShinDora Nesub, Anda menyetujui untuk mematuhi ketentuan layanan ini.',
          '',
          '2. Penggunaan Konten',
          'Semua konten di platform ini hanya untuk penggunaan pribadi dan tidak boleh didistribusikan ulang tanpa izin.',
          '',
          '3. Akun Pengguna',
          'Anda bertanggung jawab untuk menjaga keamanan akun Anda dan semua aktivitas yang terjadi di bawah akun Anda.',
          '',
          '4. Hak Cipta',
          'Semua konten dilindungi oleh hak cipta. Kami menghormati hak kekayaan intelektual pihak ketiga.',
          '',
          '5. Perubahan Layanan',
          'Kami berhak mengubah atau menghentikan layanan kapan saja tanpa pemberitahuan sebelumnya.',
        ],
      },
      en: {
        title: 'Terms of Service',
        content: [
          '1. Users',
          'By using ShinDora Nesub services, you agree to comply with these terms of service.',
          '',
          '2. Content Usage',
          'All content on this platform is for personal use only and may not be redistributed without permission.',
          '',
          '3. User Accounts',
          'You are responsible for maintaining the security of your account and all activities that occur under your account.',
          '',
          '4. Copyright',
          'All content is protected by copyright. We respect third-party intellectual property rights.',
          '',
          '5. Service Changes',
          'We reserve the right to change or discontinue services at any time without prior notice.',
        ],
      },
    },
    privacy: {
      id: {
        title: 'Kebijakan Privasi',
        content: [
          '1. Informasi yang Kami Kumpulkan',
          'Kami mengumpulkan informasi yang Anda berikan saat mendaftar, seperti email dan nama pengguna.',
          '',
          '2. Penggunaan Informasi',
          'Informasi Anda digunakan untuk memberikan layanan terbaik dan meningkatkan pengalaman pengguna.',
          '',
          '3. Keamanan Data',
          'Kami menggunakan langkah-langkah keamanan untuk melindungi informasi pribadi Anda.',
          '',
          '4. Cookie',
          'Kami menggunakan cookie untuk meningkatkan pengalaman browsing Anda.',
          '',
          '5. Berbagi Informasi',
          'Kami tidak akan membagikan informasi pribadi Anda kepada pihak ketiga tanpa persetujuan Anda.',
        ],
      },
      en: {
        title: 'Privacy Policy',
        content: [
          '1. Information We Collect',
          'We collect information you provide when registering, such as email and username.',
          '',
          '2. Use of Information',
          'Your information is used to provide the best service and improve user experience.',
          '',
          '3. Data Security',
          'We use security measures to protect your personal information.',
          '',
          '4. Cookies',
          'We use cookies to enhance your browsing experience.',
          '',
          '5. Information Sharing',
          'We will not share your personal information with third parties without your consent.',
        ],
      },
    },
    disclaimer: {
      id: {
        title: 'Penafian',
        content: [
          '1. Konten',
          'ShinDora Nesub tidak memiliki atau mengklaim kepemilikan atas konten anime yang ditampilkan di platform ini.',
          '',
          '2. Hak Cipta',
          'Semua hak cipta anime adalah milik pemegang hak cipta asli dan studio produksi.',
          '',
          '3. Tujuan',
          'Platform ini dibuat untuk tujuan edukasi dan hiburan. Kami mendorong pengguna untuk mendukung rilis resmi.',
          '',
          '4. Akurasi',
          'Kami berusaha memberikan subtitle yang akurat, namun tidak dapat menjamin 100% keakuratan terjemahan.',
          '',
          '5. Tanggung Jawab',
          'ShinDora Nesub tidak bertanggung jawab atas kerugian atau kerusakan yang timbul dari penggunaan layanan ini.',
        ],
      },
      en: {
        title: 'Disclaimer',
        content: [
          '1. Content',
          'ShinDora Nesub does not own or claim ownership of the anime content displayed on this platform.',
          '',
          '2. Copyright',
          'All anime copyrights belong to the original copyright holders and production studios.',
          '',
          '3. Purpose',
          'This platform is created for educational and entertainment purposes. We encourage users to support official releases.',
          '',
          '4. Accuracy',
          'We strive to provide accurate subtitles, but cannot guarantee 100% translation accuracy.',
          '',
          '5. Liability',
          'ShinDora Nesub is not responsible for any loss or damage arising from the use of this service.',
        ],
      },
    },
  };

  const pageContent = content[type][language];

  return (
    <div className="max-w-4xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">{pageContent.title}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {pageContent.content.map((paragraph, index) => (
              <p
                key={index}
                className={`text-gray-700 dark:text-gray-300 ${
                  paragraph.startsWith('1.') ||
                  paragraph.startsWith('2.') ||
                  paragraph.startsWith('3.') ||
                  paragraph.startsWith('4.') ||
                  paragraph.startsWith('5.')
                    ? 'font-semibold mt-6'
                    : ''
                } ${paragraph === '' ? 'h-2' : ''}`}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default InfoPage;