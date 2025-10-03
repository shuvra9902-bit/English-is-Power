import { Phone, Mail } from 'lucide-react';

export function TopBar() {
  return (
    <div className="bg-[#2c4a68] text-white py-2.5 text-sm">
      <div className="max-w-7xl mx-auto px-5 flex justify-between items-center flex-wrap gap-2">
        <div className="flex gap-7 flex-wrap">
          <span className="flex items-center gap-2">
            <Phone size={16} />
            01930174402
          </span>
          <span className="flex items-center gap-2">
            <Mail size={16} />
            shuvra9902@gmail.com
          </span>
        </div>
        <div>Welcome to English is Power!!!</div>
      </div>
    </div>
  );
}
