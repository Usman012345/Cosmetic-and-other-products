import React, { useRef, useState } from 'react';
import { adminApi } from '../services/api';

/**
 * Reusable Admin image field supporting direct URLs, relative asset paths,
 * and client-compressed file uploads (Vercel Blob or inline data URL fallback).
 */
export function AdminImageField({ label, value = '', onChange }) {
  const inputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setUploadError('');
    try {
      const res = await adminApi.uploadImage(file);
      onChange(res.url);
    } catch (err) {
      setUploadError(err.message || 'Upload failed');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  return (
    <div className="admin-image-field">
      <label className="admin-label">{label}</label>
      <div className="admin-image-field__row">
        <div className="admin-image-field__preview">
          {value ? (
            <img src={value} alt={label} />
          ) : (
            <span className="admin-image-field__empty">No image</span>
          )}
        </div>
        <div className="admin-image-field__controls">
          <input
            type="text"
            className="admin-input"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="/assets/images/..."
          />
          <div className="admin-image-field__actions">
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              onChange={handleFile}
              style={{ display: 'none' }}
            />
            <button
              type="button"
              className="admin-btn admin-btn--secondary"
              disabled={uploading}
              onClick={() => inputRef.current?.click()}
            >
              {uploading ? 'Uploading...' : 'Upload Image'}
            </button>
            {value && (
              <button
                type="button"
                className="admin-btn admin-btn--ghost"
                onClick={() => onChange('')}
              >
                Clear
              </button>
            )}
          </div>
          {uploadError && <p className="admin-inline-error">{uploadError}</p>}
        </div>
      </div>
    </div>
  );
}
