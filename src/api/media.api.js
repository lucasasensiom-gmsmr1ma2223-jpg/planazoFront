import { http } from "./http";

export async function apiUploadImage(file) {
  const form = new FormData();
  form.append("image", file);

  const { data } = await http.post("/media/upload", form, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data; // { url, publicId }
}