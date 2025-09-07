import React, { useState, useRef } from 'react';
import { Heart, Camera, X, ChevronLeft, ChevronRight, Upload, Edit, Save, Image } from 'lucide-react';

interface Photo {
  id: number;
  src: string;
  caption: string;
  title: string;
  location: string;
  category: 'smile' | 'odisha' | 'aiims' | 'friends' | 'family' | 'kiddo' | 'sibling' | 'other';
  date?: string;
  isUploaded?: boolean;
}

interface PhotoGalleryProps {
  setCurrentPage: (page: string) => void;
  theme: 'snow' | 'hearts';
}

const PhotoGallery: React.FC<PhotoGalleryProps> = ({ setCurrentPage }) => {
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAddingPhoto, setIsAddingPhoto] = useState(false);
  const [isEditingCaption, setIsEditingCaption] = useState<number | null>(null);
  const [newCaption, setNewCaption] = useState('');
  const [newPhoto, setNewPhoto] = useState({
    title: '',
    location: '',
    caption: '',
    category: 'other' as Photo['category'],
    imageFile: null as File | null,
    previewUrl: '',
  });
  const [activeCategory, setActiveCategory] = useState<Photo['category'] | 'all'>('all');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Initial photos with categories
  const [photos, setPhotos] = useState<Photo[]>([
    {
      id: 1,
      src: 'https://i.postimg.cc/CxDRzx7T/IMG-20250907-WA0018.jpg',
      caption: 'Your beautiful smile nowadays brightens my day 😊',
      title: 'Radiant Smile',
      location: 'Poolside',
      category: 'smile',
    },
    {
      id: 2,
      src: 'https://i.postimg.cc/T27LsS1S/IMG-20250907-WA0019.jpg',
      caption: 'magical moments in Odisha🌅',
      title: 'Odisha Sunset',
      location: 'Puri Beach',
      category: 'odisha',
    },
    {
      id: 3,
      src: 'https://i.postimg.cc/brGRrVTw/Whats-App-Image-2025-09-07-at-14-57-16-a1b267f7.jpg',
      caption: 'Fun times with your amazing friends 🌺',
      title: 'Friends Gathering',
      location: 'Cafe',
      category: 'friends',
    },
    {
      id: 4,
      src: 'https://i.postimg.cc/yY3db8wg/IMG-20250907-WA0016.jpg',
      caption: 'Precious family moments 🏔️',
      title: 'Family Vacation',
      location: 'Mountain Resort',
      category: 'family',
    },
    {
      id: 5,
      src: 'https://i.postimg.cc/mgQrT6ZT/IMG-20250907-WA0013.jpg',
      caption: 'Another adorable smile that I am obsessed with 🌸',
      title: 'Joyful Moment',
      location: 'Garden',
      category: 'smile',
    },
  
    {
      id: 7,
      src: 'https://i.postimg.cc/VLJrPRbN/IMG-20250907-WA0017.jpg',
      caption: 'At AIIMS Raipur — making a difference every day 🏥',
      title: 'Work Life',
      location: 'AIIMS Raipur',
      category: 'aiims',
    },
    {
      id: 8,
      src: 'https://i.postimg.cc/pT0TghW8/IMG-20250907-WA0020.jpg',
      caption: 'Your little one brings so much joy 👶',
      title: 'With Kiddo',
      location: 'Home',
      category: 'kiddo',
    },
    {
      id: 9,
      src: 'https://i.postimg.cc/vHC1YVWt/IMG-20250907-WA0021.jpg',
      caption: 'Sibling bond is something special 👫',
      title: 'Brother & Sister',
      location: 'Family Home',
      category: 'sibling',
    },
  ]);

  const filteredPhotos = activeCategory === 'all' 
    ? photos 
    : photos.filter(photo => photo.category === activeCategory);

  const openPhoto = (index: number) => {
    setCurrentIndex(index);
    setSelectedPhoto(index);
  };

  const closePhoto = () => {
    setSelectedPhoto(null);
    setIsEditingCaption(null);
  };

  const nextPhoto = () => {
    setCurrentIndex((prev) => (prev + 1) % filteredPhotos.length);
  };

  const prevPhoto = () => {
    setCurrentIndex((prev) => (prev - 1 + filteredPhotos.length) % filteredPhotos.length);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      
      reader.onloadend = () => {
        setNewPhoto({
          ...newPhoto,
          imageFile: file,
          previewUrl: reader.result as string,
        });
      };
      
      reader.readAsDataURL(file);
    }
  };

  const triggerFileInput = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleAddPhoto = () => {
    if (newPhoto.title && newPhoto.caption && newPhoto.previewUrl) {
      const newPhotoObj: Photo = {
        id: photos.length + 1,
        src: newPhoto.previewUrl,
        caption: newPhoto.caption,
        title: newPhoto.title,
        location: newPhoto.location,
        category: newPhoto.category,
        isUploaded: true,
      };
      
      setPhotos([...photos, newPhotoObj]);
      setNewPhoto({
        title: '',
        location: '',
        caption: '',
        category: 'other',
        imageFile: null,
        previewUrl: '',
      });
      setIsAddingPhoto(false);
    }
  };

  const handleEditCaption = (id: number) => {
    const photo = photos.find(p => p.id === id);
    if (photo) {
      setNewCaption(photo.caption);
      setIsEditingCaption(id);
    }
  };

  const saveCaption = (id: number) => {
    setPhotos(photos.map(photo => 
      photo.id === id ? { ...photo, caption: newCaption } : photo
    ));
    setIsEditingCaption(null);
    setNewCaption('');
  };

  const categories: { id: Photo['category'] | 'all'; label: string; emoji: string }[] = [
    { id: 'all', label: 'All Photos', emoji: '📸' },
    { id: 'smile', label: 'Cute Smiles', emoji: '😊' },
    { id: 'odisha', label: 'Odisha Trip', emoji: '🌅' },
    { id: 'aiims', label: 'AIIMS Raipur', emoji: '🏥' },
    { id: 'friends', label: 'With Friends', emoji: '👯‍♀️' },
    { id: 'family', label: 'Family Moments', emoji: '👨‍👩‍👧‍👦' },
    { id: 'kiddo', label: 'With Kiddo', emoji: '👶' },
    { id: 'sibling', label: 'Sibling', emoji: '👫' },
    { id: 'other', label: 'Other Memories', emoji: '💭' },
  ];

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold handwriting text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500 mb-6">
            Our Beautiful Memories 📸
          </h1>
          <p className="text-xl bubbly text-gray-600 max-w-2xl mx-auto">
            Capturing special moments together
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-full font-medium bubbly transition-all duration-300 ${
                activeCategory === category.id
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-100 shadow'
              }`}
            >
              {category.emoji} {category.label}
            </button>
          ))}
        </div>

        {/* Add Photo Button */}
        <div className="flex justify-center mb-12">
          <button
            onClick={() => setIsAddingPhoto(true)}
            className="px-6 py-3 bg-gradient-to-r from-green-500 to-teal-500 text-white rounded-full font-bold bubbly hover:scale-110 transition-all duration-300 shadow-lg flex items-center gap-2"
          >
            <Upload className="w-5 h-5" /> Add Your Memory
          </button>
        </div>

        {/* Add Photo Form */}
        {isAddingPhoto && (
          <div className="bg-white p-8 rounded-3xl shadow-xl mb-12 max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold handwriting text-gray-800 mb-6 text-center">
              Add a New Memory
            </h2>
            
            {/* Photo Upload Area */}
            <div className="mb-6">
              <label className="block text-gray-700 mb-2 bubbly">Your Photo</label>
              <div 
                onClick={triggerFileInput}
                className="border-2 border-dashed border-gray-300 rounded-2xl p-8 text-center cursor-pointer hover:border-purple-400 transition-colors duration-300 bg-gray-50"
              >
                {newPhoto.previewUrl ? (
                  <div className="flex flex-col items-center">
                    <img 
                      src={newPhoto.previewUrl} 
                      alt="Preview" 
                      className="max-h-48 rounded-lg mb-4 object-contain"
                    />
                    <p className="text-gray-600 bubbly">Click to change photo</p>
                  </div>
                ) : (
                  <div className="flex flex-col items-center">
                    <Image className="w-16 h-16 text-gray-400 mb-4" />
                    <p className="text-gray-600 bubbly mb-2">Click to upload a photo</p>
                    <p className="text-sm text-gray-500">PNG, JPG, GIF up to 10MB</p>
                  </div>
                )}
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  className="hidden"
                  accept="image/*"
                />
              </div>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-gray-700 mb-2 bubbly">Title</label>
                <input
                  type="text"
                  value={newPhoto.title}
                  onChange={(e) => setNewPhoto({...newPhoto, title: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="Give your memory a title"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2 bubbly">Location</label>
                <input
                  type="text"
                  value={newPhoto.location}
                  onChange={(e) => setNewPhoto({...newPhoto, location: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="Where was this photo taken?"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2 bubbly">Category</label>
                <select
                  value={newPhoto.category}
                  onChange={(e) => setNewPhoto({...newPhoto, category: e.target.value as Photo['category']})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
                  <option value="smile">Cute Smile</option>
                  <option value="odisha">Odisha Trip</option>
                  <option value="aiims">AIIMS Raipur</option>
                  <option value="friends">With Friends</option>
                  <option value="family">Family Moments</option>
                  <option value="kiddo">With Kiddo</option>
                  <option value="sibling">Sibling</option>
                  <option value="other">Other Memory</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-700 mb-2 bubbly">Your Story</label>
                <textarea
                  value={newPhoto.caption}
                  onChange={(e) => setNewPhoto({...newPhoto, caption: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent h-32"
                  placeholder="Tell the story behind this photo..."
                />
              </div>
              <div className="flex justify-center gap-4 pt-4">
                <button
                  onClick={handleAddPhoto}
                  disabled={!newPhoto.previewUrl || !newPhoto.title || !newPhoto.caption}
                  className={`px-6 py-3 rounded-full font-bold bubbly transition-all duration-300 shadow-lg flex items-center gap-2 ${
                    newPhoto.previewUrl && newPhoto.title && newPhoto.caption
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:scale-110'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  <Save className="w-5 h-5" /> Save Memory
                </button>
                <button
                  onClick={() => setIsAddingPhoto(false)}
                  className="px-6 py-3 bg-gray-200 text-gray-700 rounded-full font-bold bubbly hover:bg-gray-300 transition-all duration-300"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Photo Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {filteredPhotos.map((photo, index) => (
            <div
              key={photo.id}
              className="group relative cursor-pointer hover-lift"
              onClick={() => openPhoto(index)}
            >
              {/* Polaroid Frame */}
              <div className="bg-white p-4 rounded-2xl shadow-xl transform rotate-1 group-hover:rotate-0 transition-all duration-300">
                <div className="relative overflow-hidden rounded-lg">
                  <img
                    src={photo.src}
                    alt={photo.title}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  {/* Uploaded indicator */}
                  {photo.isUploaded && (
                    <div className="absolute top-2 right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
                      <Upload className="w-3 h-3" /> Your Photo
                    </div>
                  )}
                  
                  {/* Hover overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Camera className="w-8 h-8 text-white" />
                  </div>
                </div>
                
                {/* Polaroid caption */}
                <div className="mt-4 text-center">
                  <h3 className="font-bold handwriting text-gray-800 text-lg">{photo.title}</h3>
                  <p className="text-sm bubbly text-gray-600 mt-1">{photo.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {selectedPhoto !== null && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="relative max-w-4xl max-h-full">
              {/* Close button */}
              <button
                onClick={closePhoto}
                className="absolute -top-4 -right-4 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-transform duration-200 z-10"
              >
                <X className="w-5 h-5 text-gray-800" />
              </button>
              {/* Navigation arrows */}
              <button
                onClick={prevPhoto}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-all duration-200 text-white"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={nextPhoto}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-all duration-200 text-white"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
              {/* Photo */}
              <div className="bg-white p-6 rounded-3xl shadow-2xl">
                <img
                  src={filteredPhotos[currentIndex].src}
                  alt={filteredPhotos[currentIndex].title}
                  className="w-full max-h-96 object-cover rounded-2xl mb-4"
                />
                <div className="text-center">
                  <h3 className="text-2xl font-bold handwriting text-gray-800 mb-2">
                    {filteredPhotos[currentIndex].title}
                  </h3>
                  
                  {isEditingCaption === filteredPhotos[currentIndex].id ? (
                    <div className="mb-4">
                      <textarea
                        value={newCaption}
                        onChange={(e) => setNewCaption(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent mb-3"
                        rows={3}
                      />
                      <button
                        onClick={() => saveCaption(filteredPhotos[currentIndex].id)}
                        className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full font-bold bubbly hover:scale-110 transition-all duration-300 shadow-lg flex items-center gap-2 mx-auto"
                      >
                        <Save className="w-4 h-4" /> Save Story
                      </button>
                    </div>
                  ) : (
                    <div className="mb-4">
                      <p className="text-lg bubbly text-gray-600 leading-relaxed mb-3">
                        {filteredPhotos[currentIndex].caption}
                      </p>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleEditCaption(filteredPhotos[currentIndex].id);
                        }}
                        className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full font-medium bubbly hover:bg-gray-200 transition-all duration-300 flex items-center gap-2 mx-auto"
                      >
                        <Edit className="w-4 h-4" /> Edit Story
                      </button>
                    </div>
                  )}
                  
                  <Heart className="w-6 h-6 text-pink-500 mx-auto mt-4" />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Album Message */}
        <div className="text-center p-8 bg-gradient-to-r from-purple-500/10 to-pink-500/10 backdrop-blur-sm rounded-3xl border border-white/30 mb-12">
          <p className="text-2xl handwriting text-gray-700 leading-relaxed">
            "These memories are precious, and I'm so glad you have more to create   "
          </p>
        </div>

        {/* Navigation */}
        <div className="flex justify-center">
          <button
            onClick={() => setCurrentPage('surprise')}
            className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full font-bold bubbly hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-purple-300/50"
          >
            Surprise Time! 🎁
          </button>
        </div>
      </div>
    </div>
  );
};

export default PhotoGallery;