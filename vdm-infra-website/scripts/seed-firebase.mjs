// Seed script - uses local image paths (no Storage upload needed)
// Run with: node scripts/seed-firebase.mjs

import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, getDocs } from 'firebase/firestore';
import { getAuth, signInWithEmailAndPassword } from 'firebase/auth';

const firebaseConfig = {
    apiKey: 'AIzaSyB2VEF-Pb21-8t6FNWGTUpUdbiueE1hu1s',
    authDomain: 'vdm-infra.firebaseapp.com',
    projectId: 'vdm-infra',
    storageBucket: 'vdm-infra.firebasestorage.app',
    messagingSenderId: '882175630785',
    appId: '1:882175630785:web:5db7486e7066aa9dd0a340',
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

// Project data (using local image paths from /public/images/)
const projects = [
    { title: 'Roadway Formation', imageUrl: '/images/work1.jpg', category: 'Roads', description: 'Professional roadway formation and construction' },
    { title: 'Sub-grade Preparation', imageUrl: '/images/work10.jpg', category: 'Roads', description: 'Sub-grade preparation for road construction' },
    { title: 'Quarry Operations', imageUrl: '/images/work12.jpg', category: 'Quarry', description: 'Large-scale quarry operations and management' },
    { title: 'Canal Works', imageUrl: '/images/work13.jpg', category: 'Water', description: 'Canal construction and water management' },
    { title: 'Bridge Construction', imageUrl: '/images/work14.jpg', category: 'Bridges', description: 'Bridge construction and structural engineering' },
    { title: 'Dam Projects', imageUrl: '/images/work15.jpg', category: 'Dams', description: 'Dam construction and water infrastructure' },
    { title: 'Hard Rock Excavation', imageUrl: '/images/work18.jpg', category: 'Excavation', description: 'Hard rock excavation using advanced techniques' },
    { title: 'Controlled Blasting', imageUrl: '/images/work52.jpg', category: 'Blasting', description: 'Controlled blasting for rock fragmentation' },
    { title: 'Rock Fragmentation', imageUrl: '/images/work59.jpg', category: 'Blasting', description: 'Rock fragmentation using innovative methods' },
];

// Team members data
const teamMembers = [
    { name: 'MAHENDRA B. NIKAM', role: 'Founder', credentials: 'DCE, BE CIVIL', experience: '22+ Years Experience', contact: '+91 8329671271', photoUrl: '/images/team-mahendra.png' },
    { name: 'DARSHAN S. SONGIRE', role: 'Co-Founder', credentials: 'DCE, BE CIVIL', experience: '3+ Years Experience', contact: '+91 9637696595', photoUrl: '/images/team-darshan.png' },
    { name: 'DURGESH DESHPANDE', role: 'Co-Founder', credentials: 'DCE, BE CIVIL', experience: '3+ Years Experience', contact: '+91 9923500922', photoUrl: '/images/team-durgesh.png' },
    { name: 'VISHAL SONAWANE', role: 'Co-Founder', credentials: 'DCE, BE CIVIL', experience: '3+ Years Experience', contact: '+91 7769871371', photoUrl: '/images/team-vishal.png' },
    { name: 'YOGESH WALKHADE', role: 'Business Development', credentials: 'BE CIVIL', experience: '', contact: '+91 7387353535', photoUrl: '/images/team-yogesh.png' },
];

// FAQs data
const faqs = [
    { question: 'What is the Plasma technique?', answer: 'Pulse Plasma is an innovative technique for hard rock fragmentation that operates without vibration and noise, making it ideal for sensitive environments and urban areas.' },
    { question: 'What is Chemical rock fragmentation?', answer: 'Chemical rock fragmentation uses expansive chemical compounds to break rocks safely and effectively without the use of explosives, reducing environmental impact.' },
    { question: 'What is Diamond Wire Cutting?', answer: 'Diamond Wire Cutting is a precision cutting technique used for concrete and rock cutting with minimal vibration and dust, perfect for delicate structures.' },
    { question: 'What types of construction projects do you handle?', answer: 'We handle a wide range of projects including roads, bridges, canals, dams, residential developments, and commercial infrastructure.' },
    { question: 'Do you offer joint venture opportunities?', answer: 'Yes, we actively seek strategic partnerships for residential and commercial development projects. Contact us to discuss potential collaborations.' },
    { question: 'What areas do you serve?', answer: 'We primarily serve Pune and surrounding regions, with capabilities to undertake projects across Maharashtra and beyond.' },
];

async function checkEmpty(collectionName) {
    const snap = await getDocs(collection(db, collectionName));
    if (!snap.empty) {
        console.log(`  ⚠️  ${collectionName} already has ${snap.size} docs — skipping`);
        return false;
    }
    return true;
}

async function seedProjects() {
    console.log('\n📋 Seeding Projects...');
    if (!(await checkEmpty('projects'))) return;
    for (let i = 0; i < projects.length; i++) {
        const p = projects[i];
        await addDoc(collection(db, 'projects'), {
            ...p, order: i,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        });
        console.log(`  ✅ ${p.title}`);
    }
    console.log(`✅ ${projects.length} projects seeded!`);
}

async function seedTeamMembers() {
    console.log('\n👥 Seeding Team Members...');
    if (!(await checkEmpty('team_members'))) return;
    for (let i = 0; i < teamMembers.length; i++) {
        const m = teamMembers[i];
        await addDoc(collection(db, 'team_members'), {
            ...m, order: i,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        });
        console.log(`  ✅ ${m.name}`);
    }
    console.log(`✅ ${teamMembers.length} team members seeded!`);
}

async function seedFAQs() {
    console.log('\n❓ Seeding FAQs...');
    if (!(await checkEmpty('faqs'))) return;
    for (let i = 0; i < faqs.length; i++) {
        const f = faqs[i];
        await addDoc(collection(db, 'faqs'), {
            ...f, order: i,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        });
        console.log(`  ✅ ${f.question.slice(0, 40)}...`);
    }
    console.log(`✅ ${faqs.length} FAQs seeded!`);
}

async function main() {
    console.log('🔥 Firebase Seeding Script');
    console.log('========================\n');

    console.log('🔐 Signing in...');
    await signInWithEmailAndPassword(auth, 'paragnankar3997@gmail.com', 'Vdm@3997');
    console.log('✅ Authenticated!\n');

    await seedProjects();
    await seedTeamMembers();
    await seedFAQs();

    console.log('\n🎉 All data seeded successfully!');
    process.exit(0);
}

main().catch((err) => {
    console.error('❌ Seeding failed:', err.message);
    process.exit(1);
});
