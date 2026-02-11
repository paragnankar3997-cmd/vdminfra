import { useState, useEffect } from 'react';
import { getProjects, addProject, updateProject, deleteProject } from '../../api/projects';
import './AdminShared.css';

const ProjectsManager = () => {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);
    const [editing, setEditing] = useState(null);
    const [saving, setSaving] = useState(false);
    const [form, setForm] = useState({ title: '', description: '', category: '', order: 0 });
    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState('');

    useEffect(() => { loadProjects(); }, []);

    const loadProjects = async () => {
        setLoading(true);
        try {
            const data = await getProjects();
            setProjects(data);
        } catch (err) {
            console.error('Failed to load projects:', err);
        }
        setLoading(false);
    };

    const openAdd = () => {
        setEditing(null);
        setForm({ title: '', description: '', category: '', order: projects.length });
        setImageFile(null);
        setImagePreview('');
        setShowModal(true);
    };

    const openEdit = (project) => {
        setEditing(project);
        setForm({
            title: project.title || '',
            description: project.description || '',
            category: project.category || '',
            order: project.order || 0,
        });
        setImageFile(null);
        setImagePreview(project.imageUrl || '');
        setShowModal(true);
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImageFile(file);
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const handleSave = async () => {
        if (!form.title.trim()) return;
        setSaving(true);
        try {
            if (editing) {
                await updateProject(editing.id, form, imageFile);
            } else {
                await addProject(form, imageFile);
            }
            setShowModal(false);
            await loadProjects();
        } catch (err) {
            console.error('Save failed:', err);
        }
        setSaving(false);
    };

    const handleDelete = async (project) => {
        try {
            await deleteProject(project.id, project.imageUrl);
            setShowDeleteConfirm(null);
            await loadProjects();
        } catch (err) {
            console.error('Delete failed:', err);
        }
    };

    if (loading) {
        return (
            <div className="loading-state">
                <div className="loading-spinner" />
                <p>Loading projects...</p>
            </div>
        );
    }

    return (
        <div className="manager-container">
            <div className="manager-toolbar">
                <p style={{ margin: 0, color: '#888' }}>{projects.length} project(s)</p>
                <button className="add-btn" onClick={openAdd}>+ Add Project</button>
            </div>

            {projects.length === 0 ? (
                <div className="empty-state">
                    <p>No projects yet</p>
                    <p style={{ fontSize: '0.85rem' }}>Click "Add Project" to get started</p>
                </div>
            ) : (
                <div className="item-list">
                    {projects.map((project) => (
                        <div key={project.id} className="item-card">
                            {project.imageUrl && (
                                <img src={project.imageUrl} alt={project.title} className="item-thumb" />
                            )}
                            <div className="item-info">
                                <p className="item-title">{project.title}</p>
                                <p className="item-subtitle">
                                    {project.category || 'No category'} • {project.description?.slice(0, 60) || 'No description'}
                                </p>
                            </div>
                            <div className="item-actions">
                                <button className="edit-btn" onClick={() => openEdit(project)}>Edit</button>
                                <button className="delete-btn" onClick={() => setShowDeleteConfirm(project)}>Delete</button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Add/Edit Modal */}
            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <h3>{editing ? 'Edit Project' : 'Add Project'}</h3>
                        <div className="form-group">
                            <label>Title</label>
                            <input
                                value={form.title}
                                onChange={(e) => setForm({ ...form, title: e.target.value })}
                                placeholder="Project title"
                            />
                        </div>
                        <div className="form-group">
                            <label>Description</label>
                            <textarea
                                value={form.description}
                                onChange={(e) => setForm({ ...form, description: e.target.value })}
                                placeholder="Brief description"
                            />
                        </div>
                        <div className="form-group">
                            <label>Category</label>
                            <input
                                value={form.category}
                                onChange={(e) => setForm({ ...form, category: e.target.value })}
                                placeholder="e.g. Roads, Bridges, Dams"
                            />
                        </div>
                        <div className="form-group">
                            <label>Image</label>
                            <div className="file-upload-area" onClick={() => document.getElementById('project-image').click()}>
                                {imagePreview ? (
                                    <img src={imagePreview} alt="Preview" className="file-preview" />
                                ) : (
                                    <p>Click to upload image</p>
                                )}
                            </div>
                            <input
                                id="project-image"
                                type="file"
                                accept="image/*"
                                onChange={handleImageChange}
                                style={{ display: 'none' }}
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

            {/* Delete Confirmation */}
            {showDeleteConfirm && (
                <div className="modal-overlay" onClick={() => setShowDeleteConfirm(null)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <h3>Delete Project</h3>
                        <p className="confirm-text">
                            Are you sure you want to delete "{showDeleteConfirm.title}"?
                        </p>
                        <p className="confirm-warning">This action cannot be undone.</p>
                        <div className="modal-actions">
                            <button className="cancel-btn" onClick={() => setShowDeleteConfirm(null)}>Cancel</button>
                            <button className="confirm-delete-btn" onClick={() => handleDelete(showDeleteConfirm)}>
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProjectsManager;
