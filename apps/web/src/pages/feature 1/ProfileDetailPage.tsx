import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import useCurrentUser from "@/hooks/auth/useCurrentUser";
import useUpdateProfile from "@/hooks/auth/useUpdateProfile";
import { profileSchema, type ProfileSchema } from "@/Schema/feature 1/profile";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import useUploadProfilePicture from "@/hooks/auth/useUploadProfilePicture";

function ProfilePhoto({
  name,
  avatar,
}: {
  name: string;
  avatar: string | null;
}) {
  const upload = useUploadProfilePicture();
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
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

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const selected = event.target.files?.[0];
    event.target.value = "";
    if (!selected) return;

    const allowedTypes = ["image/jpeg", "image/png", "image/gif"];
    const validExtension = /\.(jpe?g|png|gif)$/i.test(selected.name);

    if (!allowedTypes.includes(selected.type) || !validExtension) {
      toast.error("Only JPG, JPEG, PNG, and GIF images are allowed");
      return;
    }
    if (selected.size > 1024 * 1024) {
      toast.error("Image size must not exceed 1MB");
      return;
    }
    setFile(selected);
  }

  function handleUpload() {
    if (!file) return;
    upload.mutate(file, { onSuccess: () => setFile(null) });
  }

  return (
    <div className="flex flex-wrap items-center gap-5">
      <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full bg-blue-100 text-3xl font-bold text-[#1557C0]">
        {preview || avatar ? (
          <img
            src={preview || avatar || ""}
            alt="Profile"
            className="h-full w-full object-cover"
          />
        ) : (
          name.charAt(0).toUpperCase()
        )}
      </div>

      <div className="space-y-2">
        <h2 className="text-lg font-bold text-[#102B55]">Profile Photo</h2>
        <p className="text-sm text-gray-500">
          JPG, JPEG, PNG, or GIF. Maximum size: 1MB.
        </p>

        <input
          ref={inputRef}
          type="file"
          accept=".jpg,.jpeg,.png,.gif,image/jpeg,image/png,image/gif"
          onChange={handleFileChange}
          className="hidden"
        />

        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => inputRef.current?.click()}
            disabled={upload.isPending}
          >
            Choose Photo
          </Button>

          {file && (
            <Button
              type="button"
              onClick={handleUpload}
              disabled={upload.isPending}
              className="bg-[#1557C0] text-white hover:bg-[#1049A5]"
            >
              {upload.isPending ? "Uploading..." : "Upload Photo"}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

function ProfileHeader() {
  return (
    <header className="flex items-center gap-4">
      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-[#1557C0]">
        <span className="text-2xl">♙</span>
      </div>
      <div>
        <h1 className="text-3xl font-bold text-[#102B55]">Profile</h1>
        <p className="mt-1 text-gray-500">
          Manage your personal information and preferences
        </p>
      </div>
    </header>
  );
}

function ProfileLoading() {
  return <p className="p-8 text-center text-gray-500">Loading profile...</p>;
}

function ProfileError() {
  return (
    <p className="p-8 text-center text-red-600">Unable to load your profile.</p>
  );
}

export default function ProfilePage() {
  const { data: user, isLoading, error } = useCurrentUser();
  const updateProfile = useUpdateProfile();
  const form = useForm<ProfileSchema>({
    resolver: zodResolver(profileSchema),
    defaultValues: { name: "", phone: "" },
  });

  useEffect(() => {
    if (user) form.reset({ name: user.name, phone: user.phone ?? "" });
  }, [user, form]);

  const saveProfile = (values: ProfileSchema) => updateProfile.mutate(values);

  if (isLoading) return <ProfileLoading />;
  if (error || !user) return <ProfileError />;

  return (
    <main className="min-h-[calc(100vh-80px)] bg-gray-50 px-6 py-12">
      <div className="mx-auto max-w-5xl space-y-8">
        <ProfileHeader />
        <form
          onSubmit={form.handleSubmit(saveProfile)}
          className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm"
        >
          <div className="space-y-8">
            <ProfilePhoto name={user.name} avatar={user.avatar} />
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                {...form.register("name")}
                className="h-14 bg-gray-50"
              />
              {form.formState.errors.name && (
                <p className="text-sm text-red-500">
                  {form.formState.errors.name.message}
                </p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                value={user.email}
                disabled
                className="h-14 bg-gray-100 text-gray-500"
              />
              <p className="text-xs text-gray-500">
                Email cannot be changed directly. It requires email
                verification.
              </p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                {...form.register("phone")}
                placeholder="Enter your phone number"
                className="h-14 bg-gray-50"
              />
              {form.formState.errors.phone && (
                <p className="text-sm text-red-500">
                  {form.formState.errors.phone.message}
                </p>
              )}
            </div>
            <div className="border-t border-gray-100 pt-6">
              <Button
                type="submit"
                disabled={!form.formState.isDirty || updateProfile.isPending}
                className="bg-[#1557C0] px-8 text-white hover:bg-[#1049A5]"
              >
                {updateProfile.isPending ? "Saving..." : "Save Changes"}
              </Button>
            </div>
          </div>
        </form>
      </div>
    </main>
  );
}
