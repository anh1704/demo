import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-white font-bold text-xl mb-4">TechStore</h3>
            <p className="text-sm leading-relaxed">
              Cung cấp các sản phẩm công nghệ chính hãng với giá tốt nhất thị trường.
            </p>
            <div className="flex space-x-4 mt-6">
              <a href="#" className="hover:text-emerald-400 transition">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-emerald-400 transition">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-emerald-400 transition">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Sản phẩm</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-emerald-400 transition">Điện thoại</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition">Laptop</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition">Phụ kiện</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition">Đồng hồ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Hỗ trợ</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-emerald-400 transition">Chính sách bảo hành</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition">Chính sách đổi trả</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition">Hướng dẫn mua hàng</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition">Câu hỏi thường gặp</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Liên hệ</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-2">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span>123 Đường ABC, Quận 1, TP.HCM</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-5 h-5" />
                <span>1900-xxxx</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="w-5 h-5" />
                <span>support@techstore.vn</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-sm text-center">
          <p>&copy; 2024 TechStore. Bản quyền thuộc về TechStore.</p>
        </div>
      </div>
    </footer>
  );
}
