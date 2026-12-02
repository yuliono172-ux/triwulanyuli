import { getApp, getApps, initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: 'AIzaSyAmdfxeSue5bhsjQNnSabvDofFfmcPCaWM',
  authDomain: 'triwulanyuli1-4e726.firebaseapp.com',
  projectId: 'triwulanyuli1-4e726',
  storageBucket: 'triwulanyuli1-4e726.firebasestorage.app',
  messagingSenderId: '676044981092',
  appId: '1:676044981092:web:4dd59dfda8e97101673071'
};

export const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
export const db = getFirestore(app);
export const storage = getStorage(app);
export const firebaseConfigError: string | null = null;

export interface TeacherRecord {
  id: string;
  nama: string;
  tingkatKelas: string;
  namaKelas: string;
  username: string;
  password: string;
  niy?: string;
}

export interface AppSettings {
  activeTriwulan: 'T1' | 'T2' | 'T3' | 'T4';
  laporanKopUrl?: string | null;
  tempatRaport: string;
  tanggalRaport: string;
  kepalaSekolahNama: string;
  kepalaSekolahNiy: string;
  guruKelasNama: string;
  guruKelasNiy: string;
}