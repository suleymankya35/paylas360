import { Item } from '../types';
import { ArrowLeft, Heart, MessageCircle, MapPin, Calendar, Tag, Star } from 'lucide-react';

interface ItemDetailProps {
  item: Item;
  onBack: () => void;
  onLike: (id: string) => void;
  onMessage: () => void;
}

export default function ItemDetail({ item, onBack, onLike, onMessage }: ItemDetailProps) {
  const shareTypeColors: Record<string, string> = {
    'Ödünç Ver': 'bg-blue-100 text-blue-700 border-blue-200',
    'Hediye Et': 'bg-emerald-100 text-emerald-700 border-emerald-200',
    'Takas': 'bg-purple-100 text-purple-700 border-purple-200',
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      {/* Back button */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-6 transition-colors"
      >
        <ArrowLeft size={20} />
        <span className="text-sm font-medium">Geri Dön</span>
      </button>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        {/* Image area */}
        <div className="h-64 sm:h-80 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
          <span className="text-9xl">{item.image}</span>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap gap-2 mb-4">
            <span className={`px-3 py-1.5 rounded-xl text-sm font-semibold border ${shareTypeColors[item.shareType]}`}>
              {item.shareType}
            </span>
            <span className="px-3 py-1.5 rounded-xl text-sm font-semibold bg-gray-100 text-gray-600 border border-gray-200">
              {item.condition}
            </span>
            <span className="px-3 py-1.5 rounded-xl text-sm font-semibold bg-orange-50 text-orange-600 border border-orange-200 flex items-center gap-1">
              <Tag size={14} />
              {item.category}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">{item.title}</h1>
          <p className="text-gray-600 leading-relaxed mb-6">{item.description}</p>

          {/* Owner card */}
          <div className="bg-gray-50 rounded-2xl p-5 mb-6">
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Paylaşan</h3>
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white text-xl font-bold shadow-md">
                {item.owner.name.charAt(0)}
              </div>
              <div className="flex-1">
                <p className="font-semibold text-gray-900 text-lg">{item.owner.name}</p>
                <div className="flex items-center gap-3 mt-1">
                  <span className="flex items-center gap-1 text-sm text-gray-500">
                    <MapPin size={14} />
                    {item.owner.location}
                  </span>
                  <span className="flex items-center gap-1 text-sm text-gray-500">
                    <Star size={14} className="text-yellow-500" />
                    4.8
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Meta info */}
          <div className="flex items-center gap-4 text-sm text-gray-400 mb-6">
            <span className="flex items-center gap-1">
              <Calendar size={14} />
              {new Date(item.createdAt).toLocaleDateString('tr-TR', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </span>
            <span className="flex items-center gap-1">
              <Heart size={14} />
              {item.likes} beğeni
            </span>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button
              onClick={() => onLike(item.id)}
              className={`flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold transition-all ${
                item.liked
                  ? 'bg-red-50 text-red-500 border-2 border-red-200'
                  : 'bg-gray-100 text-gray-600 border-2 border-transparent hover:bg-red-50 hover:text-red-500'
              }`}
            >
              <Heart size={18} fill={item.liked ? 'currentColor' : 'none'} />
              {item.liked ? 'Beğenildi' : 'Beğen'}
            </button>
            <button
              onClick={onMessage}
              className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-200/50 hover:shadow-xl transition-all"
            >
              <MessageCircle size={18} />
              Mesaj Gönder
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
