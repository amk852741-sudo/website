/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type UserRole = 'buyer' | 'seller' | 'admin';

export interface UserProfile {
  uid: string;
  role: UserRole;
  email: string;
  username: string;
  displayName: string;
  createdAt: number;
  status: 'active' | 'pending' | 'verified' | 'rejected' | 'suspended';
  // Seller specific
  storeName?: string;
  phone?: string;
  country?: string;
  nationalIdUrl?: string;
  profileImageUrl?: string;
}

export interface Game {
  id: string;
  name: string;
  slug: string;
  icon: string;
  banner: string;
}

export interface Listing {
  id: string;
  sellerId: string;
  gameId: string;
  title: string;
  description: string;
  price: number;
  currency: string;
  images: string[];
  status: 'available' | 'sold' | 'escrow' | 'pending';
  createdAt: number;
  features: string[];
}
