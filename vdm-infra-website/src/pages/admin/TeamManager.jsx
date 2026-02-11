import { useState, useEffect } from 'react';
import { getTeamMembers, addTeamMember, updateTeamMember, deleteTeamMember } from '../../api/team';
import './AdminShared.css';

const TeamManager = () => {
    const [members, setMembers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);
    const [editing, setEditing] = useState(null);
    const [saving, setSaving] = useState(false);
    const [form, setForm] = useState({
        name: '', role: '', credentials: '', experience: '', contact: '', order: 0,
    });
    const [photoFile, setPhotoFile] = useState(null);
    const [photoPreview, setPhotoPreview] = useState('');

    useEffect(() => { loadMembers(); }, []);

    const loadMembers = async () => {
        setLoading(true);
        try {
            const data = await getTeamMembers();
            setMembers(data);
        } catch (err) {
            console.error('Failed to load team members:', err);
        }
        setLoading(false);
    };

    const openAdd = () => {
        setEditing(null);
        setForm({ name: '', role: '', credentials: '', experience: '', contact: '', order: members.length });
        setPhotoFile(null);
        setPhotoPreview('');
        setShowModal(true);
    };

    const openEdit = (member) => {
        setEditing(member);
        setForm({
            name: member.name || '',
            role: member.role || '',
            credentials: member.credentials || '',
            experience: member.experience || '',
            contact: member.contact || '',
            order: member.order || 0,
        });
        setPhotoFile(null);
        setPhotoPreview(member.photoUrl || '');
        setShowModal(true);
    };

    const handlePhotoChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setPhotoFile(file);
            setPhotoPreview(URL.createObjectURL(file));
        }
    };

    const handleSave = async () => {
        if (!form.name.trim()) return;
        setSaving(true);
        try {
            if (editing) {
                await updateTeamMember(editing.id, form, photoFile);
            } else {
                await addTeamMember(form, photoFile);
            }
            setShowModal(false);
            await loadMembers();
        } catch (err) {
            console.error('Save failed:', err);
        }
        setSaving(false);
    };

    const handleDelete = async (member) => {
        try {
            await deleteTeamMember(member.id, member.photoUrl);
            setShowDeleteConfirm(null);
            await loadMembers();
        } catch (err) {
            console.error('Delete failed:', err);
        }
    };

    if (loading) {
        return (
            <div className="loading-state">
                <div className="loading-spinner" />
                <p>Loading team members...</p>
            </div>
        );
    }

    return (
        <div className="manager-container">
            <div className="manager-toolbar">
                <p style={{ margin: 0, color: '#888' }}>{members.length} member(s)</p>
                <button className="add-btn" onClick={openAdd}>+ Add Member</button>
            </div>

            {members.length === 0 ? (
                <div className="empty-state">
                    <p>No team members yet</p>
                    <p style={{ fontSize: '0.85rem' }}>Click "Add Member" to get started</p>
                </div>
            ) : (
                <div className="item-list">
                    {members.map((member) => (
                        <div key={member.id} className="item-card">
                            {member.photoUrl ? (
                                <img src={member.photoUrl} alt={member.name} className="item-thumb" style={{ borderRadius: '50%' }} />
                            ) : (
                                <div className="item-thumb" style={{ borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>
                                    👤
                                </div>
                            )}
                            <div className="item-info">
                                <p className="item-title">{member.name}</p>
                                <p className="item-subtitle">{member.role} • {member.credentials}</p>
                            </div>
                            <div className="item-actions">
                                <button className="edit-btn" onClick={() => openEdit(member)}>Edit</button>
                                <button className="delete-btn" onClick={() => setShowDeleteConfirm(member)}>Delete</button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <h3>{editing ? 'Edit Team Member' : 'Add Team Member'}</h3>
                        <div className="form-group">
                            <label>Name</label>
                            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Full name" />
                        </div>
                        <div className="form-group">
                            <label>Role / Position</label>
                            <input value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} placeholder="e.g. Founder, Co-Founder" />
                        </div>
                        <div className="form-group">
                            <label>Credentials</label>
                            <input value={form.credentials} onChange={(e) => setForm({ ...form, credentials: e.target.value })} placeholder="e.g. DCE, BE CIVIL" />
                        </div>
                        <div className="form-group">
                            <label>Experience</label>
                            <input value={form.experience} onChange={(e) => setForm({ ...form, experience: e.target.value })} placeholder="e.g. 22+ Years Experience" />
                        </div>
                        <div className="form-group">
                            <label>Contact</label>
                            <input value={form.contact} onChange={(e) => setForm({ ...form, contact: e.target.value })} placeholder="+91 XXXXXXXXXX" />
                        </div>
                        <div className="form-group">
                            <label>Photo</label>
                            <div className="file-upload-area" onClick={() => document.getElementById('team-photo').click()}>
                                {photoPreview ? (
                                    <img src={photoPreview} alt="Preview" className="file-preview" style={{ borderRadius: '50%' }} />
                                ) : (
                                    <p>Click to upload photo</p>
                                )}
                            </div>
                            <input id="team-photo" type="file" accept="image/*" onChange={handlePhotoChange} style={{ display: 'none' }} />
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
                        <h3>Delete Team Member</h3>
                        <p className="confirm-text">Are you sure you want to remove "{showDeleteConfirm.name}"?</p>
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

export default TeamManager;
