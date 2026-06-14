import { Item } from '../types';
import { Heart, MapPin, Clock, MessageCircle } from 'lucide-react';

interface ItemCardProps {
  item: Item;
  onLike: (id: string) => void;
  onMessage: (item: Item) => void;
  onDetail: (item: Item) => void;
}

export default function ItemCard({ item, onLike, onMessage, onDetail }: ItemCardProps) {
  const shareTypeColors: Record<string, string> = {
    'Ödünç Ver': 'bg-blue-100 text-blue-700',
    'Hediye Et': 'bg-emerald-100 text-emerald-700',
    'Takas': 'bg-purple-100 text-purple-700',
  };

  const conditionColors: Record<string, string> = {
    'Yeni': 'bg-green-100 text-green-700',
    'İyi': 'bg-blue-100 text-blue-700',
    'Orta': 'bg-yellow-100 text-yellow-700',
    'Kullanılmış': 'bg-gray-100 text-gray-600',
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden group">
      {/* Image/Emoji area */}
      <div
        className="relative h-48 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center cursor-pointer"
        onClick={() => onDetail(item)}
      >
        <span className="text-7xl group-hover:scale-110 transition-transform duration-300">
          {item.image}
        </span>
        <div className="absolute top-3 left-3 flex gap-2">
          <span className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${shareTypeColors[item.shareType]}`}>
            {item.shareType}
          </span>
        </div>
        <div className="absolute top-3 right-3">
          <span className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${conditionColors[item.condition]}`}>
            {item.condition}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3
          className="font-semibold text-gray-900 text-lg mb-1 cursor-pointer hover:text-emerald-600 transition-colors"
          onClick={() => onDetail(item)}
        >
          {item.title}
        </h3>
        <p className="text-gray-500 text-sm line-clamp-2 mb-3">{item.description}</p>

        {/* Owner info */}
        <div className="flex items-center gap-2 mb-3">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white text-xs font-bold">
            {item.owner.name.charAt(0)}
          </div>
          <div>
            <p className="text-xs font-medium text-gray-700">{item.owner.name}</p>
            <div className="flex items-center gap-1 text-xs text-gray-400">
              <MapPin size={10} />
              {item.owner.location}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-50">
          <div className="flex items-center gap-1 text-xs text-gray-400">
            <Clock size={12} />
            {new Date(item.createdAt).toLocaleDateString('tr-TR')}
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={(e) => { e.stopPropagation(); onLike(item.id); }}
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                item.liked
                  ? 'bg-red-50 text-red-500'
                  : 'bg-gray-50 text-gray-500 hover:bg-red-50 hover:text-red-500'
              }`}
            >
              <Heart size={14} fill={item.liked ? 'currentColor' : 'none'} />
              {item.likes}
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); onMessage(item); }}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-emerald-50 text-emerald-600 hover:bg-emerald-100 transition-all"
            >
              <MessageCircle size={14} />
              Mesaj
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
