import { db } from '../config/firebase';
import {
    collection, getDocs, addDoc, updateDoc, deleteDoc, doc, orderBy, query,
} from 'firebase/firestore';

const COLLECTION = 'team_members';

// Convert a File to a base64 data URL
const fileToBase64 = (file) => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
});

export const getTeamMembers = async () => {
    const q = query(collection(db, COLLECTION), orderBy('order', 'asc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
};

export const addTeamMember = async (data, photoFile) => {
    let photoUrl = '';
    if (photoFile) {
        photoUrl = await fileToBase64(photoFile);
    }
    return addDoc(collection(db, COLLECTION), {
        ...data,
        photoUrl,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    });
};

export const updateTeamMember = async (id, data, photoFile) => {
    const updates = { ...data, updatedAt: new Date().toISOString() };
    if (photoFile) {
        updates.photoUrl = await fileToBase64(photoFile);
    }
    return updateDoc(doc(db, COLLECTION, id), updates);
};

export const deleteTeamMember = async (id) => {
    return deleteDoc(doc(db, COLLECTION, id));
};
