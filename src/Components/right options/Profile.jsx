import React, { useState } from 'react';
import { User, Mail, Edit, Eye, EyeOff, Camera, Check, X } from 'lucide-react';
import { updateUser, verifyPassword } from '../../utils/auth';
import { useToast } from '../Toast';

const emptyForm = (userData) => ({
  username: userData?.username || userData?.email?.split('@')[0] || '',
  password: '',
  newPassword: '',
  confirmPassword: '',
  image: userData?.profileImage || null,
});

const inputClass =
  'w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500';

const Profile = ({ userData, onEdit, onNavigate }) => {
  const { notify } = useToast();
  const [showPassword, setShowPassword] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState(() => emptyForm(userData));

  if (!userData) {
    return (
      <div className="flex-1 flex items-center justify-center py-4">
        <div className="w-full max-w-2xl bg-white rounded-xl shadow-md overflow-hidden">
          <div className="bg-indigo-600 p-6 text-white">
            <h1 className="text-2xl font-bold">Profile</h1>
          </div>
          <div className="p-6 text-center space-y-4">
            <p className="text-gray-600">Please sign in to view your profile</p>
            <button
              type="button"
              onClick={() => onNavigate('Sign In')}
              className="px-4 py-2 bg-indigo-600 rounded-lg text-white hover:bg-indigo-700 active:bg-indigo-700 transition-colors"
            >
              Go to Sign In
            </button>
          </div>
        </div>
      </div>
    );
  }

  const startEditing = () => {
    setFormData(emptyForm(userData));
    setError('');
    setIsEditing(true);
  };

  const cancelEditing = () => {
    setFormData(emptyForm(userData));
    setError('');
    setIsEditing(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      setError('Image must be less than 2MB');
      return;
    }
    if (!file.type.startsWith('image/')) {
      setError('Please upload an image file');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setFormData((prev) => ({ ...prev, image: reader.result }));
      setError('');
    };
    reader.readAsDataURL(file);
    event.target.value = '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.username.trim()) {
      setError('Username is required');
      return;
    }

    setIsLoading(true);
    try {
      if (formData.newPassword) {
        if (!formData.password) throw new Error('Enter your current password to set a new one');
        if (!(await verifyPassword(userData.email, formData.password))) {
          throw new Error('Current password is incorrect');
        }
        if (formData.newPassword.length < 8) {
          throw new Error('New password must be at least 8 characters');
        }
        if (formData.newPassword !== formData.confirmPassword) {
          throw new Error("New passwords don't match");
        }
      }

      const updated = await updateUser(userData.email, {
        username: formData.username,
        profileImage: formData.image,
        newPassword: formData.newPassword || undefined,
      });

      onEdit(updated);
      setIsEditing(false);
      notify('Your profile was updated.', 'success', 'Profile saved');
    } catch (err) {
      setError(err.message || 'Failed to update profile. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const shownImage = isEditing ? formData.image : userData.profileImage;
  const shownName = isEditing ? formData.username : userData.username;

  return (
    <div className="flex-1 flex items-center justify-center py-4">
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-md overflow-hidden">
        <div className="bg-indigo-600 p-6 text-white">
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <User className="h-6 w-6" />
            {isEditing ? 'Edit Profile' : 'My Profile'}
          </h1>
        </div>

        <div className="p-6">
          {error && (
            <div role="alert" className="mb-4 p-3 bg-red-50 text-red-600 rounded-lg text-sm">
              {error}
            </div>
          )}

          <div className="flex flex-col items-center mb-8">
            <div className="relative group">
              <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-lg bg-gray-200 flex items-center justify-center">
                {shownImage ? (
                  <img src={shownImage} alt={`${shownName || 'Your'} profile`} className="w-full h-full object-cover" />
                ) : (
                  <User className="h-16 w-16 text-gray-400" />
                )}
              </div>

              {isEditing && (
                <>
                  <label
                    htmlFor="profileImageUpload"
                    className="absolute inset-0 rounded-full cursor-pointer flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity"
                  >
                    <Camera className="h-8 w-8 text-white" />
                    <span className="sr-only">Change profile photo</span>
                  </label>
                  <input
                    type="file"
                    id="profileImageUpload"
                    accept="image/*"
                    className="hidden"
                    onChange={handleImageUpload}
                  />
                  <label
                    htmlFor="profileImageUpload"
                    aria-hidden="true"
                    className="absolute bottom-0 right-0 bg-indigo-600 text-white rounded-full p-2 shadow cursor-pointer border-2 border-white"
                  >
                    <Camera className="h-4 w-4" />
                  </label>
                  {formData.image && (
                    <button
                      type="button"
                      onClick={() => setFormData((prev) => ({ ...prev, image: null }))}
                      aria-label="Remove photo"
                      className="absolute top-0 right-0 bg-red-500 text-white rounded-full p-1 translate-x-1 -translate-y-1 hover:bg-red-600 active:bg-red-600"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  )}
                </>
              )}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1">
              <label htmlFor="username" className="text-sm font-medium text-gray-700">Username</label>
              {isEditing ? (
                <input
                  id="username"
                  type="text"
                  name="username"
                  autoComplete="username"
                  value={formData.username}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="Enter username"
                />
              ) : (
                <div className="px-4 py-2 bg-gray-50 rounded-lg">
                  <p className="text-gray-800 font-medium">{userData.username || 'No username set'}</p>
                </div>
              )}
            </div>

            <div className="space-y-1">
              <span className="text-sm font-medium text-gray-700">Email</span>
              <div className="px-4 py-2 bg-gray-50 rounded-lg flex items-center gap-2">
                <Mail className="h-5 w-5 text-gray-500" />
                <p className="text-gray-800 break-all">{userData.email || 'No email set'}</p>
              </div>
            </div>

            {isEditing && (
              <>
                <p className="text-xs text-gray-500">Leave the password fields empty to keep your current password.</p>

                <div className="space-y-1">
                  <label htmlFor="password" className="text-sm font-medium text-gray-700">Current Password</label>
                  <div className="relative">
                    <input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      autoComplete="current-password"
                      value={formData.password}
                      onChange={handleChange}
                      className={`${inputClass} pr-11`}
                      placeholder="Enter current password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 active:text-gray-700"
                    >
                      {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </button>
                  </div>
                </div>

                <div className="space-y-1">
                  <label htmlFor="newPassword" className="text-sm font-medium text-gray-700">New Password</label>
                  <input
                    id="newPassword"
                    type={showPassword ? 'text' : 'password'}
                    name="newPassword"
                    autoComplete="new-password"
                    value={formData.newPassword}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="Enter new password"
                  />
                </div>

                <div className="space-y-1">
                  <label htmlFor="confirmPassword" className="text-sm font-medium text-gray-700">Confirm New Password</label>
                  <input
                    id="confirmPassword"
                    type={showPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    autoComplete="new-password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="Confirm new password"
                  />
                </div>
              </>
            )}

            <div className="flex justify-end gap-3 pt-6">
              {isEditing ? (
                <>
                  <button
                    type="button"
                    onClick={cancelEditing}
                    className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 active:bg-gray-100 transition-colors"
                  >
                    <X className="h-5 w-5" />
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="flex items-center gap-2 px-4 py-2 bg-indigo-600 rounded-lg text-white enabled:hover:bg-indigo-700 enabled:active:bg-indigo-700 transition-colors disabled:opacity-75 disabled:cursor-not-allowed"
                  >
                    {isLoading ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Saving...
                      </>
                    ) : (
                      <>
                        <Check className="h-5 w-5" />
                        Save Changes
                      </>
                    )}
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={startEditing}
                  className="flex items-center gap-2 px-4 py-2 bg-indigo-600 rounded-lg text-white hover:bg-indigo-700 active:bg-indigo-700 transition-colors"
                >
                  <Edit className="h-5 w-5" />
                  Edit Profile
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;
