import { db } from '../config/firebase';
import {
    collection, getDocs, addDoc, updateDoc, deleteDoc, doc, orderBy, query,
} from 'firebase/firestore';

const COLLECTION = 'gallery_images';

// Convert a File to a base64 data URL
const fileToBase64 = (file) => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
});

export const getGalleryImages = async () => {
    const q = query(collection(db, COLLECTION), orderBy('order', 'asc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
};

export const addGalleryImage = async (data, imageFile) => {
    let imageUrl = '';
    if (imageFile) {
        imageUrl = await fileToBase64(imageFile);
    }
    return addDoc(collection(db, COLLECTION), {
        ...data,
        imageUrl,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    });
};

export const updateGalleryImage = async (id, data, imageFile) => {
    const updates = { ...data, updatedAt: new Date().toISOString() };
    if (imageFile) {
        updates.imageUrl = await fileToBase64(imageFile);
    }
    return updateDoc(doc(db, COLLECTION, id), updates);
};

export const deleteGalleryImage = async (id) => {
    return deleteDoc(doc(db, COLLECTION, id));
};

export const bulkAddGalleryImages = async (files) => {
    const promises = files.map(async (file, index) => {
        const imageUrl = await fileToBase64(file);
        return addDoc(collection(db, COLLECTION), {
            title: file.name.replace(/\.[^/.]+$/, ''),
            imageUrl,
            order: Date.now() + index,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        });
    });
    return Promise.all(promises);
};
