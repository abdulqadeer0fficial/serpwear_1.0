import { useState, useEffect, useRef } from "react";
import { FaTrashAlt, FaUpload, FaImage } from "react-icons/fa";
import axios from "axios";
import { API } from "../../api/config";

const Media = () => {
  const [mediaList, setMediaList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");

  const fileInputRef = useRef(null);

  // Fetch all media on mount
  useEffect(() => {
    fetchMedia();
  }, []);

  const fetchMedia = async () => {
    setLoading(true);
    try {
      const response = await axios.get(API.getMedia);
      if (response.data.success) {
        setMediaList(response.data.data);
      } else {
        setError("Failed to load media.");
      }
    } catch (err) {
      setError("Server error. Make sure XAMPP is running.");
    } finally {
      setLoading(false);
    }
  };

  // Trigger file input click
  const handleUploadClick = () => {
    fileInputRef.current.click();
  };

  // Upload files one by one to PHP
  const handleFileChange = async (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    setUploading(true);
    setUploadError("");

    const uploadedItems = [];

    for (const file of files) {
      const formData = new FormData();
      formData.append("image", file);

      try {
        const response = await axios.post(API.uploadMedia, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });

        if (response.data.success) {
          uploadedItems.push({
            id: response.data.id,
            file_name: file.name,
            file_path: response.data.url,
          });
        } else {
          setUploadError(`Failed to upload "${file.name}": ${response.data.message}`);
        }
      } catch (err) {
        setUploadError(`Error uploading "${file.name}". Try again.`);
      }
    }

    // Prepend newly uploaded files to the top of the grid
    if (uploadedItems.length > 0) {
      setMediaList((prev) => [...uploadedItems, ...prev]);
    }

    setUploading(false);

    // Reset input so same file can be re-selected
    e.target.value = "";
  };

  // Delete media
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this image?")) return;

    try {
      const response = await axios.post(API.deleteMedia, { id });
      if (response.data.success) {
        setMediaList((prev) => prev.filter((item) => item.id !== id));
      } else {
        alert(response.data.message);
      }
    } catch (err) {
      alert("Delete failed. Try again.");
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold mb-0">Media</h2>
        <span className="text-secondary">
          Total: {mediaList.length} image{mediaList.length !== 1 ? "s" : ""}
        </span>
      </div>

      {/* Upload Error */}
      {uploadError && (
        <div className="alert alert-danger py-2 mb-3">{uploadError}</div>
      )}

      {/* Fetch Error */}
      {error && (
        <div className="alert alert-danger py-2 mb-3">{error}</div>
      )}

      {/* Upload Box */}
      <div
        className="rounded-3 p-4 mb-4 d-flex flex-column align-items-center justify-content-center text-center"
        style={{
          backgroundColor: "#1a1a1a",
          border: "2px dashed #444",
          cursor: uploading ? "not-allowed" : "pointer",
          opacity: uploading ? 0.7 : 1,
        }}
        onClick={!uploading ? handleUploadClick : undefined}
      >
        <FaUpload size={28} className="mb-2" style={{ color: "#7c3aed" }} />
        <h6 className="fw-semibold mb-1">
          {uploading ? "Uploading..." : "Click to upload images"}
        </h6>
        <p className="text-secondary mb-0" style={{ fontSize: "0.85rem" }}>
          {uploading
            ? "Please wait while files are being uploaded"
            : "Supports JPG, PNG, WEBP — you can select multiple files"}
        </p>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          onChange={handleFileChange}
          className="d-none"
        />
      </div>

      {/* Media Grid */}
      {loading ? (
        <div className="text-center py-5">
          <p className="text-secondary">Loading media...</p>
        </div>
      ) : mediaList.length === 0 ? (
        <div className="text-center py-5">
          <FaImage size={40} className="text-secondary mb-3" />
          <p className="text-secondary">No media files found.</p>
        </div>
      ) : (
        <div className="row g-3">
          {mediaList.map((item) => (
            <div className="col-6 col-sm-4 col-md-3 col-lg-2" key={item.id}>
              <div
                className="media-card rounded-3 overflow-hidden position-relative"
                style={{ backgroundColor: "#1a1a1a" }}
              >
                <div style={{ height: "140px", overflow: "hidden" }}>
                  <img
                    src={item.file_path}
                    alt={item.file_name}
                    className="w-100 h-100"
                    style={{ objectFit: "cover", display: "block" }}
                    onError={(e) => {
                      e.target.src = "https://via.placeholder.com/140?text=No+Image";
                    }}
                  />
                </div>

                {/* Delete Button */}
                <button
                  onClick={() => handleDelete(item.id)}
                  className="btn btn-sm btn-danger position-absolute d-flex align-items-center justify-content-center"
                  style={{
                    top: "8px",
                    right: "8px",
                    width: "30px",
                    height: "30px",
                    padding: 0,
                    borderRadius: "50%",
                  }}
                  title="Delete"
                >
                  <FaTrashAlt size={12} />
                </button>

                {/* File Name */}
                <div className="p-2">
                  <p
                    className="text-secondary mb-0 text-truncate"
                    style={{ fontSize: "0.8rem" }}
                  >
                    {item.file_name}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Styles */}
      <style>{`
        .media-card {
          transition: box-shadow 0.3s ease;
        }
        .media-card:hover {
          box-shadow: 0 4px 16px rgba(0,0,0,0.3);
        }
      `}</style>
    </div>
  );
};

export default Media;