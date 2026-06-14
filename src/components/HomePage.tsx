import { useState } from 'react';
import { Item } from '../types';
import { categories } from '../data';
import { useItems } from '../context/ItemsContext';
import ItemCard from './ItemCard';
import ItemDetail from './ItemDetail';
import { TrendingUp, Filter, Plus, Sparkles } from 'lucide-react';

interface HomePageProps {
  searchQuery: string;
  onNavigateMessages: () => void;
  onNavigateAdd: () => void;
}

export default function HomePage({ searchQuery, onNavigateMessages, onNavigateAdd }: HomePageProps) {
  const { items, toggleLike } = useItems();
  const [selectedCategory, setSelectedCategory] = useState('Tümü');
  const [selectedItem, setSelectedItem] = useState<Item | null>(null);
  const [sortBy, setSortBy] = useState<'newest' | 'popular'>('newest');

  const filteredItems = items
    .filter((item) => {
      const matchCategory = selectedCategory === 'Tümü' || item.category === selectedCategory;
      const matchSearch =
        !searchQuery ||
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.owner.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCategory && matchSearch && item.isAvailable;
    })
    .sort((a, b) => {
      if (sortBy === 'popular') return b.likes - a.likes;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

  if (selectedItem) {
    return (
      <ItemDetail
        item={selectedItem}
        onBack={() => setSelectedItem(null)}
        onLike={toggleLike}
        onMessage={onNavigateMessages}
      />
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 pb-24 md:pb-6">
      {/* Hero / Welcome Section */}
      <div className="bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 rounded-3xl p-6 sm:p-8 mb-8 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full -translate-y-1/2 translate-x-1/4" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white rounded-full translate-y-1/2 -translate-x-1/4" />
        </div>
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles size={20} />
            <span className="text-sm font-medium text-emerald-100">Paylaş360 Platformu</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold mb-2">
            Kullanmadığın eşyaları paylaş,{' '}
            <span className="text-yellow-200">ihtiyacın olanı bul!</span>
          </h1>
          <p className="text-emerald-100 text-sm sm:text-base mb-5 max-w-lg">
            Komşularınla eşyalarını paylaş, sürdürülebilir bir topluluk oluştur. Ödünç ver, takas et veya hediye et.
          </p>
          <button
            onClick={onNavigateAdd}
            className="inline-flex items-center gap-2 px-6 py-3 bg-white text-emerald-700 font-semibold rounded-xl hover:bg-emerald-50 active:scale-[0.97] transition-all shadow-lg"
          >
            <Plus size={18} />
            İlk Eşyanı Paylaş
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
        {[
          { label: 'Paylaşılan Eşya', value: items.length, icon: '📦' },
          { label: 'Aktif Kullanıcı', value: items.length > 0 ? new Set(items.map(i => i.owner.id)).size : 0, icon: '👥' },
          { label: 'Ödünç Verilen', value: items.filter(i => i.shareType === 'Ödünç Ver').length, icon: '🔄' },
          { label: 'Hediye Edilen', value: items.filter(i => i.shareType === 'Hediye Et').length, icon: '🎁' },
        ].map((stat) => (
          <div
            key={stat.label}
            className="bg-white rounded-2xl border border-gray-100 p-4 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">{stat.icon}</span>
              <div>
                <p className="text-xl font-bold text-gray-900">{stat.value}</p>
                <p className="text-xs text-gray-500">{stat.label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Categories */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
            <Filter size={18} />
            Kategoriler
          </h2>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setSortBy('newest')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                sortBy === 'newest' ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-500'
              }`}
            >
              En Yeni
            </button>
            <button
              onClick={() => setSortBy('popular')}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                sortBy === 'popular' ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-500'
              }`}
            >
              <TrendingUp size={12} />
              Popüler
            </button>
          </div>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => setSelectedCategory(cat.name)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                selectedCategory === cat.name
                  ? 'bg-emerald-500 text-white shadow-md shadow-emerald-200'
                  : 'bg-white border border-gray-200 text-gray-600 hover:border-emerald-300 hover:text-emerald-600'
              }`}
            >
              <span>{cat.icon}</span>
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Items Grid */}
      {items.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-3xl border border-gray-100">
          <span className="text-7xl mb-6 block">📦</span>
          <h3 className="text-2xl font-bold text-gray-800 mb-3">Henüz ilan yok</h3>
          <p className="text-gray-400 mb-6 max-w-md mx-auto">
            Topluluğumuz yeni başlıyor! İlk eşyanı paylaşarak bu hareketi başlat.
          </p>
          <button
            onClick={onNavigateAdd}
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold rounded-xl shadow-lg shadow-emerald-200/50 hover:shadow-xl active:scale-[0.97] transition-all"
          >
            <Plus size={18} />
            İlk İlanı Oluştur
          </button>
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="text-center py-16">
          <span className="text-6xl mb-4 block">🔍</span>
          <h3 className="text-xl font-semibold text-gray-700 mb-2">Sonuç bulunamadı</h3>
          <p className="text-gray-400">Farklı bir arama terimi veya kategori deneyin.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredItems.map((item) => (
            <ItemCard
              key={item.id}
              item={item}
              onLike={toggleLike}
              onMessage={() => onNavigateMessages()}
              onDetail={setSelectedItem}
            />
          ))}
        </div>
      )}
    </div>
  );
}
