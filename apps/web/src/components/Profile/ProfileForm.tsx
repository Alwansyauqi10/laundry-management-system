import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import ProfilePhoto from "./ProfilePhoto";
import {
  ProfileInputField,
  ProfileEmailField,
  ProfileSaveButton,
} from "./ProfileFormFields";
import useUpdateProfile from "@/hooks/auth/useUpdateProfile";
import { profileSchema, type ProfileSchema } from "@/Schema/profile";

type Props = {
  user: {
    name: string;
    email: string;
    phone: string | null;
    avatar: string | null;
  };
};

export default function ProfileForm({ user }: Props) {
  const form = useForm<ProfileSchema>({
    resolver: zodResolver(profileSchema),
    defaultValues: { name: user.name, phone: user.phone ?? "" },
  });
  const updateProfile = useUpdateProfile();
  useEffect(() => {
    form.reset({ name: user.name, phone: user.phone ?? "" });
  }, [user, form]);
  return (
    <form
      onSubmit={form.handleSubmit((values) => updateProfile.mutate(values))}
      className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm md:p-8"
    >
      <div className="space-y-7 md:space-y-8">
        <ProfilePhoto name={user.name} avatar={user.avatar} />
        <ProfileInputField
          name="name"
          label="Name"
          register={form.register}
          error={form.formState.errors.name}
        />
        <ProfileEmailField email={user.email} />
        <ProfileInputField
          name="phone"
          label="Phone Number"
          register={form.register}
          error={form.formState.errors.phone}
          placeholder="Enter your phone number"
        />
        <ProfileSaveButton
          pending={updateProfile.isPending}
          disabled={!form.formState.isDirty}
        />
      </div>
    </form>
  );
}
