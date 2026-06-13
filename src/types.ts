/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  name: string;
  category: 'Diamond' | 'Gold' | 'Bridal' | 'Signature';
  price: number; // in INR
  displayPrice: string;
  image: string;
  description: string;
  metal: string;
  gemstone: string;
  carat?: string;
  certificate?: string;
  purity?: string;
}

export interface Collection {
  id: string;
  name: string;
  description: string;
  image: string;
  count: number;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  review: string;
  rating: number;
  date: string;
  avatarInitials: string;
}

export interface Booking {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  notes?: string;
  status: 'Pending' | 'Confirmed';
}

export interface CustomDesign {
  metal: string;
  gemstoneShape: string;
  carat: string;
  name: string;
  email: string;
  phone: string;
  notes?: string;
}

export interface TrustFactor {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface InstagramPost {
  id: string;
  image: string;
  likes: string;
  caption: string;
}
