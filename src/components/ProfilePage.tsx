import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useItems } from '../context/ItemsContext';
import { MapPin, Calendar, Edit3, Save, X, Package, Heart, Star, Settings, Trash2, Plus } from 'lucide-react';

interface ProfilePageProps {
  onNavigateAdd: () => void;
}

export default function ProfilePage({ onNavigateAdd }: ProfilePageProps) {
  const { user, logout } = useAuth();
  const { items, deleteItem } = useItems();
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(user?.name || '');
  const [editBio, setEditBio] = useState(user?.bio || '');
  const [editLocation, setEditLocation] = useState(user?.location || '');
  const [saved, setSaved] = useState(false);

  const myItems = items.filter((item) => item.owner.id === user?.id);
  const totalLikes = myItems.reduce((sum, item) => sum + item.likes, 0);

  const handleSave = () => {
    setIsEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleDelete = (id: string) => {
    if (confirm('Bu ilanı silmek istediğinize emin misiniz?')) {
      deleteItem(id);
    }
  };

  const stats = [
    { label: 'Paylaşım', value: myItems.length, icon: <Package size={18} className="text-emerald-500" /> },
    { label: 'Beğeni', value: totalLikes, icon: <Heart size={18} className="text-red-400" /> },
    { label: 'Puan', value: myItems.length > 0 ? '5.0' : '-', icon: <Star size={18} className="text-yellow-500" /> },
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 pb-24 md:pb-6">
      {saved && (
        <div className="fixed top-20 right-4 bg-emerald-500 text-white px-6 py-3 rounded-xl shadow-lg z-50 animate-fade-in">
          ✅ Profil güncellendi!
        </div>
      )}

      {/* Profile Card */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden mb-6">
        {/* Cover */}
        <div className="h-32 bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 relative">
          <div className="absolute -bottom-12 left-6">
            <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white text-4xl font-bold border-4 border-white shadow-xl">
              {(isEditing ? editName : user?.name || 'U').charAt(0).toUpperCase()}
            </div>
          </div>
        </div>

        <div className="pt-16 pb-6 px-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              {isEditing ? (
                <div className="space-y-3">
                  <div>
                    <label className="text-xs font-medium text-gray-500 mb-1 block">Ad Soyad</label>
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-500 mb-1 block">Hakkımda</label>
                    <textarea
                      value={editBio}
                      onChange={(e) => setEditBio(e.target.value)}
                      rows={2}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent resize-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-500 mb-1 block">Konum</label>
                    <input
                      type="text"
                      value={editLocation}
                      onChange={(e) => setEditLocation(e.target.value)}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                    />
                  </div>
                </div>
              ) : (
                <>
                  <h1 className="text-2xl font-bold text-gray-900">{editName || user?.name}</h1>
                  <p className="text-gray-500 mt-1">{editBio || user?.bio}</p>
                  <div className="flex items-center gap-4 mt-3 text-sm text-gray-400">
                    <span className="flex items-center gap-1">
                      <MapPin size={14} />
                      {editLocation || user?.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar size={14} />
                      {user?.joinDate ? new Date(user.joinDate).toLocaleDateString('tr-TR', { year: 'numeric', month: 'long' }) : ''}
                    </span>
                  </div>
                </>
              )}
            </div>

            <div className="flex gap-2 ml-4">
              {isEditing ? (
                <>
                  <button
                    onClick={handleSave}
                    className="flex items-center gap-1.5 px-4 py-2 bg-emerald-500 text-white rounded-xl text-sm font-medium hover:bg-emerald-600 transition-all"
                  >
                    <Save size={16} />
                    Kaydet
                  </button>
                  <button
                    onClick={() => setIsEditing(false)}
                    className="p-2 text-gray-400 hover:text-gray-600 rounded-xl hover:bg-gray-50"
                  >
                    <X size={18} />
                  </button>
                </>
              ) : (
                <button
                  onClick={() => setIsEditing(true)}
                  className="flex items-center gap-1.5 px-4 py-2 bg-gray-100 text-gray-700 rounded-xl text-sm font-medium hover:bg-gray-200 transition-all"
                >
                  <Edit3 size={16} />
                  Düzenle
                </button>
              )}
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3 mt-6">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="text-center p-4 bg-gray-50 rounded-2xl"
              >
                <div className="flex justify-center mb-2">{stat.icon}</div>
                <p className="text-xl font-bold text-gray-900">{stat.value}</p>
                <p className="text-xs text-gray-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* My Items */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
            <Package size={20} className="text-emerald-500" />
            Paylaştığım Eşyalar
          </h2>
          <button
            onClick={onNavigateAdd}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 text-emerald-600 rounded-lg text-xs font-semibold hover:bg-emerald-100 transition-all"
          >
            <Plus size={14} />
            Yeni Ekle
          </button>
        </div>

        {myItems.length === 0 ? (
          <div className="text-center py-10">
            <span className="text-5xl block mb-3">📭</span>
            <p className="text-gray-500 mb-4">Henüz bir eşya paylaşmadınız.</p>
            <button
              onClick={onNavigateAdd}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-500 text-white rounded-xl text-sm font-medium hover:bg-emerald-600 transition-all"
            >
              <Plus size={16} />
              İlk Eşyanı Paylaş
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {myItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors"
              >
                <span className="text-3xl">{item.image}</span>
                <div className="flex-1">
                  <p className="font-semibold text-gray-900">{item.title}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="px-2 py-0.5 rounded-lg text-xs font-medium bg-emerald-100 text-emerald-700">
                      {item.shareType}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-gray-400">
                      <Heart size={12} />
                      {item.likes}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                  title="İlanı Sil"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Settings */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Settings size={20} className="text-gray-500" />
          Ayarlar
        </h2>
        <div className="space-y-2">
          <button className="w-full text-left px-4 py-3 rounded-xl text-sm text-gray-700 hover:bg-gray-50 transition-colors">
            🔔 Bildirim Ayarları
          </button>
          <button className="w-full text-left px-4 py-3 rounded-xl text-sm text-gray-700 hover:bg-gray-50 transition-colors">
            🔒 Gizlilik Ayarları
          </button>
          <button className="w-full text-left px-4 py-3 rounded-xl text-sm text-gray-700 hover:bg-gray-50 transition-colors">
            🌍 Dil Ayarları
          </button>
          <button className="w-full text-left px-4 py-3 rounded-xl text-sm text-gray-700 hover:bg-gray-50 transition-colors">
            ❓ Yardım & Destek
          </button>
          <button
            onClick={logout}
            className="w-full text-left px-4 py-3 rounded-xl text-sm text-red-500 hover:bg-red-50 transition-colors font-medium"
          >
            🚪 Çıkış Yap
          </button>
        </div>
      </div>
    </div>
  );
}
