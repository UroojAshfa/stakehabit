"use client";

import React from 'react';
import { Camera, Upload, X, AlertCircle, CheckCircle, Image as ImageIcon } from 'lucide-react';

export function ImageUpload({
  onImageSelect,
  maxSizeMB = 5,
  acceptedFormats = ['image/jpeg', 'image/png', 'image/jpg', 'image/webp'],
  preview = true,
  className = ''
}) {
  const [selectedImage, setSelectedImage] = React.useState(null);
  const [error, setError] = React.useState(null);
  const [isDragging, setIsDragging] = React.useState(false);
  const fileInputRef = React.useRef(null);

  const validateFile = (file) => {
    // Check file type
    if (!acceptedFormats.includes(file.type)) {
      return `Invalid file type. Please upload: ${acceptedFormats.map(f => f.split('/')[1]).join(', ')}`;
    }

    // Check file size
    const fileSizeMB = file.size / (1024 * 1024);
    if (fileSizeMB > maxSizeMB) {
      return `File size must be less than ${maxSizeMB}MB. Your file is ${fileSizeMB.toFixed(2)}MB`;
    }

    return null;
  };

  const handleFileSelect = (file) => {
    setError(null);

    const validationError = validateFile(file);
    if (validationError) {
      setError(validationError);
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const imageData = {
        file,
        preview: reader.result,
        name: file.name,
        size: file.size,
        type: file.type
      };
      setSelectedImage(imageData);
      onImageSelect(imageData);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleFileInputChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleRemove = () => {
    setSelectedImage(null);
    setError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    onImageSelect(null);
  };

  const formatFileSize = (bytes) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  return (
    <div className={className}>
      {!selectedImage ? (
        <div>
          <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onClick={() => fileInputRef.current?.click()}
            className={`
              relative border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all
              ${isDragging 
                ? 'border-cyan-500 bg-cyan-50' 
                : error
                ? 'border-red-300 bg-red-50'
                : 'border-slate-300 hover:border-cyan-500 hover:bg-slate-50'
              }
            `}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept={acceptedFormats.join(',')}
              onChange={handleFileInputChange}
              className="hidden"
            />

            <div className={`w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center ${
              error ? 'bg-red-100' : 'bg-slate-100'
            }`}>
              {error ? (
                <AlertCircle className="w-8 h-8 text-red-600" />
              ) : (
                <Camera className="w-8 h-8 text-slate-400" />
              )}
            </div>

            <h3 className="text-lg font-semibold text-slate-900 mb-2">
              {isDragging ? 'Drop image here' : 'Upload Image'}
            </h3>
            <p className="text-sm text-slate-600 mb-4">
              Drag and drop or click to browse
            </p>

            <div className="text-xs text-slate-500">
              <p>Supported formats: {acceptedFormats.map(f => f.split('/')[1].toUpperCase()).join(', ')}</p>
              <p>Maximum size: {maxSizeMB}MB</p>
            </div>
          </div>

          {error && (
            <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg flex items-start gap-2">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}
        </div>
      ) : (
        <div>
          <div className="relative rounded-xl overflow-hidden border-2 border-slate-200">
            <img
              src={selectedImage.preview}
              alt="Preview"
              className="w-full h-64 object-cover"
            />
            <button
              onClick={handleRemove}
              className="absolute top-3 right-3 p-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors shadow-lg"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <span className="text-sm font-semibold text-green-900">Image uploaded successfully</span>
            </div>
            <div className="text-xs text-green-700 space-y-1">
              <p>Name: {selectedImage.name}</p>
              <p>Size: {formatFileSize(selectedImage.size)}</p>
              <p>Type: {selectedImage.type}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Example usage
export default function ImageUploadDemo() {
  const [uploadedImage, setUploadedImage] = React.useState(null);

  const handleImageSelect = (imageData) => {
    setUploadedImage(imageData);
    if (imageData) {
      console.log('Image selected:', imageData);
    } else {
      console.log('Image removed');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-900 mb-8">Image Upload Component</h1>

        {/* Demo */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-4">Default Settings</h2>
            <ImageUpload
              onImageSelect={handleImageSelect}
              maxSizeMB={5}
              acceptedFormats={['image/jpeg', 'image/png', 'image/jpg', 'image/webp']}
            />
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-4">Strict Settings (1MB, JPEG only)</h2>
            <ImageUpload
              onImageSelect={(img) => console.log('Strict upload:', img)}
              maxSizeMB={1}
              acceptedFormats={['image/jpeg']}
            />
          </div>
        </div>

        {/* Current State */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
          <h2 className="text-xl font-bold text-slate-900 mb-4">Current Upload State</h2>
          {uploadedImage ? (
            <div className="space-y-2 text-sm">
              <p><span className="font-semibold">Name:</span> {uploadedImage.name}</p>
              <p><span className="font-semibold">Size:</span> {(uploadedImage.size / 1024).toFixed(2)} KB</p>
              <p><span className="font-semibold">Type:</span> {uploadedImage.type}</p>
            </div>
          ) : (
            <p className="text-slate-600">No image uploaded yet</p>
          )}
        </div>

        {/* How to Use */}
        <div className="mt-8 bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
          <h2 className="text-xl font-bold text-slate-900 mb-4">How to Use</h2>
          <code className="block bg-slate-50 p-4 rounded text-xs overflow-auto">
{`import { ImageUpload } from '@/components/ImageUpload';

const [image, setImage] = useState(null);

<ImageUpload
  onImageSelect={(imageData) => {
    setImage(imageData);
    // imageData contains: file, preview, name, size, type
  }}
  maxSizeMB={5}
  acceptedFormats={['image/jpeg', 'image/png']}
/>

// To submit the image:
if (image) {
  const formData = new FormData();
  formData.append('image', image.file);
  // Submit formData to your API
}`}
          </code>

          <h3 className="font-semibold text-slate-900 mt-6 mb-2">Features:</h3>
          <ul className="text-sm text-slate-600 space-y-1">
            <li>✅ Drag and drop support</li>
            <li>✅ File type validation</li>
            <li>✅ File size validation</li>
            <li>✅ Image preview</li>
            <li>✅ Error handling with clear messages</li>
            <li>✅ Remove/replace functionality</li>
            <li>✅ File metadata display</li>
          </ul>
        </div>
      </div>
    </div>
  );
}