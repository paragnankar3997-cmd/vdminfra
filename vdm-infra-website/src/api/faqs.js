import { db } from '../config/firebase';
import {
    collection, getDocs, addDoc, updateDoc, deleteDoc, doc, orderBy, query,
} from 'firebase/firestore';

const COLLECTION = 'faqs';

export const getFAQs = async () => {
    const q = query(collection(db, COLLECTION), orderBy('order', 'asc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
};

export const addFAQ = async (data) => {
    return addDoc(collection(db, COLLECTION), {
        ...data,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    });
};

export const updateFAQ = async (id, data) => {
    return updateDoc(doc(db, COLLECTION, id), {
        ...data,
        updatedAt: new Date().toISOString(),
    });
};

export const deleteFAQ = async (id) => {
    return deleteDoc(doc(db, COLLECTION, id));
};
