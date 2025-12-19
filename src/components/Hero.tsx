import { Zap, Shield, Truck } from 'lucide-react';

export default function Hero() {
  return (
    <div className="bg-gradient-to-r from-emerald-50 to-teal-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Công nghệ hiện đại, giá cả tốt nhất
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Khám phá bộ sưu tập sản phẩm công nghệ cao cấp với chất lượng vượt trội
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          <div className="flex flex-col items-center text-center p-6 bg-white rounded-xl shadow-sm">
            <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center mb-4">
              <Zap className="w-7 h-7 text-emerald-600" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Giao hàng nhanh</h3>
            <p className="text-gray-600">Nhận hàng trong 24h</p>
          </div>

          <div className="flex flex-col items-center text-center p-6 bg-white rounded-xl shadow-sm">
            <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center mb-4">
              <Shield className="w-7 h-7 text-emerald-600" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Bảo hành chính hãng</h3>
            <p className="text-gray-600">Đổi trả trong 30 ngày</p>
          </div>

          <div className="flex flex-col items-center text-center p-6 bg-white rounded-xl shadow-sm">
            <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center mb-4">
              <Truck className="w-7 h-7 text-emerald-600" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Miễn phí vận chuyển</h3>
            <p className="text-gray-600">Đơn hàng trên 500K</p>
          </div>
        </div>
      </div>
    </div>
  );
}
