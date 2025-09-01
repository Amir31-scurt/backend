export class User {
  id: number;
  name: string;
  email: string;
  phone?: string;
  gender?: 'male' | 'female' | 'other';
  password: string;
  role: 'client' | 'admin' | 'tailor';
  createdAt?: Date;
}
