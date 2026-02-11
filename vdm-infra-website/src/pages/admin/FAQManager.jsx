import { useState, useEffect } from 'react';
import { getFAQs, addFAQ, updateFAQ, deleteFAQ } from '../../api/faqs';
import './AdminShared.css';

const FAQManager = () => {
    const [faqs, setFaqs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);
    const [editing, setEditing] = useState(null);
    const [saving, setSaving] = useState(false);
    const [form, setForm] = useState({ question: '', answer: '', order: 0 });

    useEffect(() => { loadFAQs(); }, []);

    const loadFAQs = async () => {
        setLoading(true);
        try {
            const data = await getFAQs();
            setFaqs(data);
        } catch (err) {
            console.error('Failed to load FAQs:', err);
        }
        setLoading(false);
    };

    const openAdd = () => {
        setEditing(null);
        setForm({ question: '', answer: '', order: faqs.length });
        setShowModal(true);
    };

    const openEdit = (faq) => {
        setEditing(faq);
        setForm({ question: faq.question || '', answer: faq.answer || '', order: faq.order || 0 });
        setShowModal(true);
    };

    const handleSave = async () => {
        if (!form.question.trim() || !form.answer.trim()) return;
        setSaving(true);
        try {
            if (editing) {
                await updateFAQ(editing.id, form);
            } else {
                await addFAQ(form);
            }
            setShowModal(false);
            await loadFAQs();
        } catch (err) {
            console.error('Save failed:', err);
        }
        setSaving(false);
    };

    const handleDelete = async (faq) => {
        try {
            await deleteFAQ(faq.id);
            setShowDeleteConfirm(null);
            await loadFAQs();
        } catch (err) {
            console.error('Delete failed:', err);
        }
    };

    if (loading) {
        return (
            <div className="loading-state">
                <div className="loading-spinner" />
                <p>Loading FAQs...</p>
            </div>
        );
    }

    return (
        <div className="manager-container">
            <div className="manager-toolbar">
                <p style={{ margin: 0, color: '#888' }}>{faqs.length} FAQ(s)</p>
                <button className="add-btn" onClick={openAdd}>+ Add FAQ</button>
            </div>

            {faqs.length === 0 ? (
                <div className="empty-state">
                    <p>No FAQs yet</p>
                    <p style={{ fontSize: '0.85rem' }}>Click "Add FAQ" to get started</p>
                </div>
            ) : (
                <div className="item-list">
                    {faqs.map((faq) => (
                        <div key={faq.id} className="item-card">
                            <div className="item-info">
                                <p className="item-title">{faq.question}</p>
                                <p className="item-subtitle">{faq.answer?.slice(0, 80)}...</p>
                            </div>
                            <div className="item-actions">
                                <button className="edit-btn" onClick={() => openEdit(faq)}>Edit</button>
                                <button className="delete-btn" onClick={() => setShowDeleteConfirm(faq)}>Delete</button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <h3>{editing ? 'Edit FAQ' : 'Add FAQ'}</h3>
                        <div className="form-group">
                            <label>Question</label>
                            <input
                                value={form.question}
                                onChange={(e) => setForm({ ...form, question: e.target.value })}
                                placeholder="Enter the question"
                            />
                        </div>
                        <div className="form-group">
                            <label>Answer</label>
                            <textarea
                                value={form.answer}
                                onChange={(e) => setForm({ ...form, answer: e.target.value })}
                                placeholder="Enter the answer"
                                rows={5}
                            />
                        </div>
                        <div className="modal-actions">
                            <button className="cancel-btn" onClick={() => setShowModal(false)}>Cancel</button>
                            <button className="save-btn" onClick={handleSave} disabled={saving}>
                                {saving ? 'Saving...' : 'Save'}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {showDeleteConfirm && (
                <div className="modal-overlay" onClick={() => setShowDeleteConfirm(null)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <h3>Delete FAQ</h3>
                        <p className="confirm-text">Are you sure you want to delete this FAQ?</p>
                        <p className="confirm-warning">This action cannot be undone.</p>
                        <div className="modal-actions">
                            <button className="cancel-btn" onClick={() => setShowDeleteConfirm(null)}>Cancel</button>
                            <button className="confirm-delete-btn" onClick={() => handleDelete(showDeleteConfirm)}>Delete</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default FAQManager;
