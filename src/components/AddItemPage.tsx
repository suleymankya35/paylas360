import { useState } from 'react';
import { categories } from '../data';
import { useAuth } from '../context/AuthContext';
import { useItems } from '../context/ItemsContext';
import { Package, FileText, Tag, Sparkles, CheckCircle } from 'lucide-react';

interface AddItemPageProps {
  onSuccess: () => void;
}

export default function AddItemPage({ onSuccess }: AddItemPageProps) {
  const { user } = useAuth();
  const { addItem } = useItems();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [condition, setCondition] = useState('');
  const [shareType, setShareType] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const conditions = ['Yeni', 'İyi', 'Orta', 'Kullanılmış'];
  const shareTypes = [
    { value: 'Ödünç Ver', icon: '🔄', desc: 'Geçici olarak paylaş' },
    { value: 'Hediye Et', icon: '🎁', desc: 'Kalıcı olarak ver' },
    { value: 'Takas', icon: '🤝', desc: 'Başka bir şeyle değiştir' },
  ];

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!title.trim()) errs.title = 'Başlık zorunludur';
    if (!description.trim()) errs.description = 'Açıklama zorunludur';
    if (!category) errs.category = 'Kategori seçiniz';
    if (!condition) errs.condition = 'Durum seçiniz';
    if (!shareType) errs.shareType = 'Paylaşım türü seçiniz';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!validate()) return;
    addItem(title.trim(), description.trim(), category, condition, shareType);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="max-w-lg mx-auto px-4 py-16 text-center">
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-10">
          <div className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="text-emerald-500" size={40} />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Eşya Eklendi! 🎉</h2>
          <p className="text-gray-500 mb-6">
            <strong>"{title}"</strong> başarıyla paylaşıma açıldı. Topluluğumuzdaki kullanıcılar artık bu eşyayı görebilir.
          </p>
          <button
            onClick={onSuccess}
            className="px-8 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold rounded-xl shadow-lg shadow-emerald-200/50 hover:shadow-xl transition-all"
          >
            Ana Sayfaya Dön
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 pb-24 md:pb-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          <Sparkles className="text-emerald-500" size={24} />
          Yeni Eşya Paylaş
        </h1>
        <p className="text-gray-500 mt-1">Kullanmadığınız eşyaları topluluğunuzla paylaşın</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-5">
          {/* Title */}
          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
              <Package size={16} />
              Eşya Adı *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Örn: Matkap Makinesi, Kamp Çadırı..."
              className={`w-full px-4 py-3 bg-gray-50 border rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all ${
                errors.title ? 'border-red-300' : 'border-gray-200'
              }`}
            />
            {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
          </div>

          {/* Description */}
          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
              <FileText size={16} />
              Açıklama *
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Eşyanız hakkında detaylı bilgi verin... (marka, durum, ne zaman müsait vb.)"
              rows={4}
              className={`w-full px-4 py-3 bg-gray-50 border rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all resize-none ${
                errors.description ? 'border-red-300' : 'border-gray-200'
              }`}
            />
            {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description}</p>}
          </div>

          {/* Category */}
          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
              <Tag size={16} />
              Kategori *
            </label>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
              {categories.filter((c) => c.name !== 'Tümü').map((cat) => (
                <button
                  type="button"
                  key={cat.name}
                  onClick={() => setCategory(cat.name)}
                  className={`flex flex-col items-center gap-1 p-3 rounded-xl text-xs font-medium transition-all ${
                    category === cat.name
                      ? 'bg-emerald-50 border-2 border-emerald-400 text-emerald-700'
                      : 'bg-gray-50 border-2 border-transparent text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <span className="text-xl">{cat.icon}</span>
                  {cat.name}
                </button>
              ))}
            </div>
            {errors.category && <p className="text-red-500 text-xs mt-1">{errors.category}</p>}
          </div>

          {/* Condition */}
          <div>
            <label className="text-sm font-semibold text-gray-700 mb-2 block">Durum *</label>
            <div className="flex gap-2 flex-wrap">
              {conditions.map((c) => (
                <button
                  type="button"
                  key={c}
                  onClick={() => setCondition(c)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    condition === c
                      ? 'bg-emerald-500 text-white shadow-md'
                      : 'bg-gray-50 text-gray-600 border border-gray-200 hover:border-emerald-300'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
            {errors.condition && <p className="text-red-500 text-xs mt-1">{errors.condition}</p>}
          </div>

          {/* Share Type */}
          <div>
            <label className="text-sm font-semibold text-gray-700 mb-2 block">Paylaşım Türü *</label>
            <div className="grid grid-cols-3 gap-3">
              {shareTypes.map((st) => (
                <button
                  type="button"
                  key={st.value}
                  onClick={() => setShareType(st.value)}
                  className={`flex flex-col items-center gap-2 p-4 rounded-xl text-sm font-medium transition-all ${
                    shareType === st.value
                      ? 'bg-emerald-50 border-2 border-emerald-400 text-emerald-700'
                      : 'bg-gray-50 border-2 border-transparent text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <span className="text-2xl">{st.icon}</span>
                  <span className="font-semibold">{st.value}</span>
                  <span className="text-xs text-gray-400">{st.desc}</span>
                </button>
              ))}
            </div>
            {errors.shareType && <p className="text-red-500 text-xs mt-1">{errors.shareType}</p>}
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full py-4 bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold rounded-xl shadow-lg shadow-emerald-200/50 hover:shadow-xl hover:shadow-emerald-300/50 active:scale-[0.98] transition-all duration-200 text-lg"
        >
          Paylaşıma Aç ✨
        </button>

        <p className="text-center text-xs text-gray-400">
          {user?.name} olarak paylaşılacak · {user?.location}
        </p>
      </form>
    </div>
  );
}
