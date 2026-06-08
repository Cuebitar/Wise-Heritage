
/**
 * composables/useFirebaseUpload.js
 * Wraps Firebase Storage uploadBytesResumable with a clean Promise interface.
 * onProgress fires with an integer 0–100 as bytes transfer.
 */
import { getApp } from 'firebase/app'
import { getDownloadURL, getStorage, ref as storageRef, uploadBytesResumable } from 'firebase/storage'

export const useFirebaseUpload = () => {
  const uploadFile = (file, path, onProgress) =>
    new Promise((resolve, reject) => {
      const task = uploadBytesResumable(storageRef(getStorage(getApp()), path), file)
      task.on(
        'state_changed',
        (snap) => onProgress?.(Math.round((snap.bytesTransferred / snap.totalBytes) * 100)),
        reject,
        () => getDownloadURL(task.snapshot.ref).then(resolve, reject),
      )
    })

  return { uploadFile }
}
