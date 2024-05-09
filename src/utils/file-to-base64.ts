export default function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const base64String = reader.result?.toString().split(",")[1];
      if (base64String) {
        resolve(base64String);
      } else {
        reject(new Error("Failed to read file as Base64"));
      }
    };
    reader.onerror = () => {
      reject(new Error("Error occurred while reading file"));
    };
    reader.readAsDataURL(file);
  });
}
