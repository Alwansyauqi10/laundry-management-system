import { useEffect, useRef, useState } from "react";
import type { ChangeEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import useUploadProfilePicture from "@/hooks/auth/useUploadProfilePicture";

type Props = { name: string; avatar: string | null };

function isValidImage(file: File) {
  const types = ["image/jpeg", "image/png", "image/gif"];
  const extension = /\.(jpe?g|png|gif)$/i.test(file.name);
  if (!types.includes(file.type) || !extension) {
    toast.error("Only JPG, JPEG, PNG, and GIF images are allowed");
    return false;
  }
  if (file.size > 1024 * 1024) {
    toast.error("Image size must not exceed 1MB");
    return false;
  }
  return true;
}

function usePhotoPreview(file: File | null) {
  const [preview, setPreview] = useState<string | null>(null);
  useEffect(() => {
    if (!file) {
      setPreview(null);
      return;
    }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);
  return preview;
}

function PhotoPreview({
  name,
  preview,
  avatar,
}: {
  name: string;
  preview: string | null;
  avatar: string | null;
}) {
  const image = preview || avatar;
  return (
    <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full bg-blue-100 text-3xl font-bold text-[#1557C0] md:h-24 md:w-24">
      {image ? (
        <img src={image} alt="Profile" className="h-full w-full object-cover" />
      ) : (
        name.charAt(0).toUpperCase()
      )}
    </div>
  );
}

function PhotoActions({
  file,
  inputRef,
  pending,
  onUpload,
  onFileChange,
}: {
  file: File | null;
  inputRef: { current: HTMLInputElement | null };
  pending: boolean;
  onUpload: () => void;
  onFileChange: (event: ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <div className="w-full space-y-3 md:w-auto md:space-y-2">
      <h2 className="text-lg font-bold text-[#102B55]">Profile Photo</h2>
      <p className="text-xs leading-5 text-gray-500 md:text-sm">
        JPG, JPEG, PNG, or GIF. Maximum size: 1MB.
      </p>
      <input
        ref={inputRef}
        type="file"
        accept=".jpg,.jpeg,.png,.gif,image/jpeg,image/png,image/gif"
        className="hidden"
        onChange={onFileChange}
      />
      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          variant="outline"
          onClick={() => inputRef.current?.click()}
          disabled={pending}
          className="flex-1 md:flex-none"
        >
          Choose Photo
        </Button>
        {file && (
          <Button
            type="button"
            onClick={onUpload}
            disabled={pending}
            className="flex-1 bg-[#1557C0] text-white hover:bg-[#1049A5] md:flex-none"
          >
            {pending ? "Uploading..." : "Upload Photo"}
          </Button>
        )}
      </div>
    </div>
  );
}

export default function ProfilePhoto({ name, avatar }: Props) {
  const upload = useUploadProfilePicture();
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const preview = usePhotoPreview(file);
  const selectFile = (event: ChangeEvent<HTMLInputElement>) => {
    const selected = event.target.files?.[0];
    event.target.value = "";
    if (selected && isValidImage(selected)) setFile(selected);
  };
  const uploadFile = () =>
    file && upload.mutate(file, { onSuccess: () => setFile(null) });
  return (
    <div className="flex flex-col items-start gap-4 md:flex-row md:items-center md:gap-5">
      <PhotoPreview name={name} preview={preview} avatar={avatar} />
      <PhotoActions
        file={file}
        inputRef={inputRef}
        pending={upload.isPending}
        onUpload={uploadFile}
        onFileChange={selectFile}
      />
    </div>
  );
}
