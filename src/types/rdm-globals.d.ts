declare module 'virtual:rdm-portal' {
  export const ADMIN_CONSOLE_ENABLED: boolean;
  export const PORTAL_ENABLED: boolean;
  export function resolvePortalKey(input?: string): string;
}

declare module 'https://www.gstatic.com/firebasejs/*' {
  const mod: any;
  export const initializeApp: any;
  export const getApps: any;
  export const getApp: any;
  export const getAuth: any;
  export const signInWithEmailAndPassword: any;
  export const signInAnonymously: any;
  export const signOut: any;
  export const onAuthStateChanged: any;
  export const getFirestore: any;
  export const collection: any;
  export const doc: any;
  export const getDoc: any;
  export const getDocs: any;
  export const setDoc: any;
  export const updateDoc: any;
  export const deleteDoc: any;
  export const addDoc: any;
  export const query: any;
  export const where: any;
  export const orderBy: any;
  export const limit: any;
  export const onSnapshot: any;
  export const serverTimestamp: any;
  export const writeBatch: any;
  export default mod;
}

declare const firebase: any;
declare const rdmAuth: any;
declare const rdmDB: any;

interface Window {
  firebase?: any;
  rdmAuth?: any;
  rdmDB?: any;
  D?: any;
  stats?: any[];
  openPlayerProfile?: (id: string) => any;
  openProfileEditMenu?: () => any;
  closeProfileEditMenu?: () => any;
  toggleProfileEditMenu?: (force?: boolean) => any;
  chooseDP?: () => any;
  adminChooseDP?: (id: string) => any;
  openOwnSocialManager?: () => any;
  selfEdit?: (key: string) => any;
  addOwnSocial?: () => any;
  editOwnSocial?: (index: number) => any;
  deleteOwnSocial?: (index: number) => any;
  editPlayer?: (id: string) => any;
  editStats?: (id: string) => any;
  addAchievement?: () => any;
  addLineup?: (existing?: any) => any;
  addUpdate?: () => any;
  renderGalleryAlbums?: () => any;
}
