// src/utils/imageUpload.js
export const simulateImageUpload = async (imageUri) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          imageUrl: 'https://dummyimage.com/600x400/6200ee/ffffff&text=Uploaded+Image',
        });
      }, 2000);
    });
  };