import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import useCurrentUser from "@/hooks/auth/useCurrentUser";
import useUpdateProfile from "@/hooks/auth/useUpdateProfile";
import { profileSchema, type ProfileSchema } from "@/Schema/profile";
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
    <div className="flex flex-col items-start gap-4 md:flex-row md:items-center md:gap-5">
      <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full bg-blue-100 text-3xl font-bold text-[#1557C0] md:h-24 md:w-24">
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

      <div className="w-full space-y-3 md:w-auto md:space-y-2">
        <h2 className="text-lg font-bold text-[#102B55]">Profile Photo</h2>
        <p className="text-xs leading-5 text-gray-500 md:text-sm">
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
            className="flex-1 md:flex-none"
          >
            Choose Photo
          </Button>

          {file && (
            <Button
              type="button"
              onClick={handleUpload}
              disabled={upload.isPending}
              className="flex-1 bg-[#1557C0] text-white hover:bg-[#1049A5] md:flex-none"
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
    <header className="flex items-center gap-3 md:gap-4">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-[#1557C0] md:h-14 md:w-14">
        <span className="text-xl md:text-2xl">♙</span>
      </div>
      <div>
        <h1 className="text-2xl font-bold text-[#102B55] md:text-3xl">
          Profile
        </h1>
        <p className="mt-1 text-xs leading-5 text-gray-500 md:text-sm">
          Manage your personal information and preferences
        </p>
      </div>
    </header>
  );
}

function ProfileLoading() {
  return (
    <p className="p-6 text-center text-sm text-gray-500 md:p-8">
      Loading profile...
    </p>
  );
}

function ProfileError() {
  return (
    <p className="p-6 text-center text-sm text-red-600 md:p-8">
      Unable to load your profile.
    </p>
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
    <main className="min-h-[calc(100vh-80px)] bg-gray-50 px-4 py-8 md:px-6 md:py-12">
      <div className="mx-auto max-w-5xl space-y-6 md:space-y-8">
        <ProfileHeader />

        <form
          onSubmit={form.handleSubmit(saveProfile)}
          className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm md:p-8"
        >
          <div className="space-y-7 md:space-y-8">
            <ProfilePhoto name={user.name} avatar={user.avatar} />

            {/* Name */}
            <div className="space-y-2">
              <Label htmlFor="name" className="font-semibold text-[#102B55]">
                Name
              </Label>
              <Input
                id="name"
                {...form.register("name")}
                className="h-12 bg-gray-50 md:h-14"
              />
              {form.formState.errors.name && (
                <p className="text-sm text-red-500">
                  {form.formState.errors.name.message}
                </p>
              )}
            </div>

            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email" className="font-semibold text-[#102B55]">
                Email
              </Label>
              <Input
                id="email"
                value={user.email}
                disabled
                className="h-12 bg-gray-100 text-gray-500 md:h-14"
              />
              <p className="text-xs leading-5 text-gray-500">
                Email cannot be changed directly. It requires email
                verification.
              </p>
            </div>

            {/* Phone Number */}
            <div className="space-y-2">
              <Label htmlFor="phone" className="font-semibold text-[#102B55]">
                Phone Number
              </Label>
              <Input
                id="phone"
                {...form.register("phone")}
                placeholder="Enter your phone number"
                className="h-12 bg-gray-50 md:h-14"
              />
              {form.formState.errors.phone && (
                <p className="text-sm text-red-500">
                  {form.formState.errors.phone.message}
                </p>
              )}
            </div>

            {/* Save Button */}
            <div className="border-t border-gray-100 pt-5 md:pt-6">
              <Button
                type="submit"
                disabled={!form.formState.isDirty || updateProfile.isPending}
                className="h-12 w-full bg-[#1557C0] text-white hover:bg-[#1049A5] md:w-auto md:px-8"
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
