import { MetadataRoute } from 'next'
import { BASE_PATH } from '@/lib/utils'

export const dynamic = 'force-static'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Chúa Thánh Thần Đấng Chữa Lành Nỗi Đau Mồ Côi',
    short_name: 'Chúa Thánh Thần',
    description: 'Báo cáo nghiên cứu chuyên sâu về Chúa Thánh Thần và vị thế nghĩa tử siêu nhiên.',
    start_url: `${BASE_PATH}/`,
    display: 'standalone',
    background_color: '#FDFBF7',
    theme_color: '#D4AF37',
    icons: [
      {
        src: `${BASE_PATH}/icon.png`,
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  }
}
