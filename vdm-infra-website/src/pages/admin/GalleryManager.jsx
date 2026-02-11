import { useState, useEffect } from 'react';
import { getGalleryImages, addGalleryImage, updateGalleryImage, deleteGalleryImage, bulkAddGalleryImages } from '../../api/gallery';
import './AdminShared.css';

const GalleryManager = () => {
    const [images, setImages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);
    const [editing, setEditing] = useState(null);
    const [saving, setSaving] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [form, setForm] = useState({ title: '', category: '', order: 0 });
    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState('');

    useEffect(() => { loadImages(); }, []);

    const loadImages = async () => {
        setLoading(true);
        try {
            const data = await getGalleryImages();
            setImages(data);
        } catch (err) {
            console.error('Failed to load images:', err);
        }
        setLoading(false);
    };

    const openAdd = () => {
        setEditing(null);
        setForm({ title: '', category: '', order: images.length });
        setImageFile(null);
        setImagePreview('');
        setShowModal(true);
    };

    const openEdit = (image) => {
        setEditing(image);
        setForm({ title: image.title || '', category: image.category || '', order: image.order || 0 });
        setImageFile(null);
        setImagePreview(image.imageUrl || '');
        setShowModal(true);
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImageFile(file);
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const handleBulkUpload = async (e) => {
        const files = Array.from(e.target.files);
        if (files.length === 0) return;
        setUploading(true);
        try {
            await bulkAddGalleryImages(files);
            await loadImages();
        } catch (err) {
            console.error('Bulk upload failed:', err);
        }
        setUploading(false);
    };

    const handleSave = async () => {
        if (!form.title.trim()) return;
        setSaving(true);
        try {
            if (editing) {
                await updateGalleryImage(editing.id, form, imageFile);
            } else {
                await addGalleryImage(form, imageFile);
            }
            setShowModal(false);
            await loadImages();
        } catch (err) {
            console.error('Save failed:', err);
        }
        setSaving(false);
    };

    const handleDelete = async (image) => {
        try {
            await deleteGalleryImage(image.id, image.imageUrl);
            setShowDeleteConfirm(null);
            await loadImages();
        } catch (err) {
            console.error('Delete failed:', err);
        }
    };

    if (loading) {
        return (
            <div className="loading-state">
                <div className="loading-spinner" />
                <p>Loading gallery...</p>
            </div>
        );
    }

    return (
        <div className="manager-container">
            <div className="manager-toolbar">
                <p style={{ margin: 0, color: '#888' }}>{images.length} image(s)</p>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    <label className="add-btn" style={{ cursor: 'pointer' }}>
                        {uploading ? 'Uploading...' : '📁 Bulk Upload'}
                        <input
                            type="file"
                            accept="image/*"
                            multiple
                            onChange={handleBulkUpload}
                            style={{ display: 'none' }}
                            disabled={uploading}
                        />
                    </label>
                    <button className="add-btn" onClick={openAdd}>+ Add Image</button>
                </div>
            </div>

            {images.length === 0 ? (
                <div className="empty-state">
                    <p>No gallery images yet</p>
                    <p style={{ fontSize: '0.85rem' }}>Click "Add Image" or use "Bulk Upload" to get started</p>
                </div>
            ) : (
                <div className="gallery-grid">
                    {images.map((image) => (
                        <div key={image.id} className="gallery-card">
                            <img src={image.imageUrl} alt={image.title} />
                            <div className="gallery-card-overlay">
                                <span className="gallery-card-title">{image.title}</span>
                                <div className="gallery-card-actions">
                                    <button
                                        style={{ background: 'rgba(255,255,255,0.9)', color: '#333' }}
                                        onClick={() => openEdit(image)}
                                    >
                                        Edit
                                    </button>
                                    <button
                                        style={{ background: 'rgba(211,47,47,0.9)', color: '#fff' }}
                                        onClick={() => setShowDeleteConfirm(image)}
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <h3>{editing ? 'Edit Image' : 'Add Image'}</h3>
                        <div className="form-group">
                            <label>Title / Caption</label>
                            <input
                                value={form.title}
                                onChange={(e) => setForm({ ...form, title: e.target.value })}
                                placeholder="Image title"
                            />
                        </div>
                        <div className="form-group">
                            <label>Category</label>
                            <input
                                value={form.category}
                                onChange={(e) => setForm({ ...form, category: e.target.value })}
                                placeholder="e.g. Roads, Bridges"
                            />
                        </div>
                        <div className="form-group">
                            <label>Image</label>
                            <div className="file-upload-area" onClick={() => document.getElementById('gallery-image').click()}>
                                {imagePreview ? (
                                    <img src={imagePreview} alt="Preview" className="file-preview" />
                                ) : (
                                    <p>Click to upload image</p>
                                )}
                            </div>
                            <input id="gallery-image" type="file" accept="image/*" onChange={handleImageChange} style={{ display: 'none' }} />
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
                        <h3>Delete Image</h3>
                        <p className="confirm-text">Are you sure you want to delete "{showDeleteConfirm.title}"?</p>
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

export default GalleryManager;
