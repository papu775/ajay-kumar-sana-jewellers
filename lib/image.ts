import type { Translator } from "@/lib/i18n/dictionary";

export const MAX_IMAGE_INPUT_BYTES = 8 * 1024 * 1024;
export const MAX_IMAGE_OUTPUT_BYTES = 300 * 1024;

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function validateImageFile(
  file: File,
  t?: Translator,
): string | null {
  if (!file.type.startsWith("image/")) {
    return (
      t?.("validation.image.type") ??
      "শুধু ছবি ফাইল আপলোড করুন (JPG, PNG বা WebP)।"
    );
  }

  if (file.size > MAX_IMAGE_INPUT_BYTES) {
    return (
      t?.("validation.image.size", {
        size: formatBytes(MAX_IMAGE_INPUT_BYTES),
      }) ?? `ছবির সাইজ ${formatBytes(MAX_IMAGE_INPUT_BYTES)}-এর কম হতে হবে।`
    );
  }

  return null;
}

/**
 * Compresses an image in the browser to a small WebP/JPEG before upload.
 * `browser-image-compression` is loaded lazily to keep the initial bundle small.
 */
export async function compressImage(
  file: File,
  t?: Translator,
): Promise<File> {
  const validationError = validateImageFile(file, t);
  if (validationError) throw new Error(validationError);

  if (
    file.size <= MAX_IMAGE_OUTPUT_BYTES &&
    (file.type === "image/webp" || file.type === "image/jpeg")
  ) {
    return file;
  }

  const { default: imageCompression } = await import(
    "browser-image-compression"
  );

  const options = {
    maxSizeMB: 0.3,
    maxWidthOrHeight: 1600,
    useWebWorker: true,
    fileType: "image/webp",
    initialQuality: 0.82,
  } as const;

  let compressed = await imageCompression(file, options);

  if (compressed.size > MAX_IMAGE_OUTPUT_BYTES) {
    compressed = await imageCompression(file, {
      ...options,
      maxSizeMB: 0.25,
      maxWidthOrHeight: 1400,
      initialQuality: 0.72,
    });
  }

  if (compressed.size > MAX_IMAGE_OUTPUT_BYTES) {
    throw new Error(
      t?.("validation.image.compressFailed") ??
        "ছবিটি ৩০০ KB-এর মধ্যে আনা যায়নি। অনুগ্রহ করে ছোট বা কম রেজোলিউশনের ছবি দিন।",
    );
  }

  const extension = compressed.type === "image/png" ? "png" : "webp";
  const baseName =
    file.name.replace(/\.[^.]+$/, "").replace(/[^a-zA-Z0-9-_]/g, "-") ||
    "image";

  return new File([compressed], `${baseName}.${extension}`, {
    type: compressed.type,
    lastModified: Date.now(),
  });
}

export function buildStoragePath(prefix: string, file: File): string {
  const extension = file.type === "image/png" ? "png" : "webp";
  const id =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2)}`;

  return `${prefix}/${id}.${extension}`;
}

export function getStoragePathFromPublicUrl(
  url: string | null | undefined,
  bucket = "product-images",
): string | null {
  if (!url) return null;

  const marker = `/storage/v1/object/public/${bucket}/`;
  const markerIndex = url.indexOf(marker);

  if (markerIndex === -1) return null;

  const rawPath = url
    .slice(markerIndex + marker.length)
    .split("?")[0]
    .split("#")[0];

  try {
    const path = decodeURIComponent(rawPath);

    if (!path || path.includes("..") || path.startsWith("/")) {
      return null;
    }

    return path;
  } catch {
    return null;
  }
}

export function isManagedStorageUrl(
  url: string | null | undefined,
  bucket = "product-images",
): boolean {
  return Boolean(getStoragePathFromPublicUrl(url, bucket));
}

/**
 * Uploaded images are already compressed to a small WebP before they reach
 * Storage, so routing them through Next's optimizer adds no benefit. Skipping
 * it also avoids Next 16's private-IP block for local Supabase in development.
 */
export function skipImageOptimization(
  url: string | null | undefined,
): boolean {
  if (!url) return false;
  if (url.startsWith("blob:") || url.startsWith("data:")) return true;

  const path = getStoragePathFromPublicUrl(url, "product-images");
  return Boolean(path);
}
