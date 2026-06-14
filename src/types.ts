export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  location: string;
  joinDate: string;
  bio: string;
}

export interface Item {
  id: string;
  title: string;
  description: string;
  category: string;
  image: string;
  owner: User;
  condition: 'Yeni' | 'İyi' | 'Orta' | 'Kullanılmış';
  shareType: 'Ödünç Ver' | 'Hediye Et' | 'Takas';
  isAvailable: boolean;
  createdAt: string;
  likes: number;
  liked: boolean;
}
