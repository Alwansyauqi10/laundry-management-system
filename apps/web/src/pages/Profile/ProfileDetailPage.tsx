import useCurrentUser from "@/hooks/auth/useCurrentUser";
import ProfileHeader from "@/components/Profile/ProfileHeader";
import ProfileForm from "@/components/Profile/ProfileForm";
import {
  ProfileLoading,
  ProfileError,
} from "@/components/Profile/ProfileFeedback";

export default function ProfileDetailPage() {
  const { data: user, isLoading, error } = useCurrentUser();
  if (isLoading) return <ProfileLoading />;
  if (error || !user) return <ProfileError />;
  return (
    <main className="min-h-[calc(100vh-80px)] bg-gray-50 px-4 py-8 md:px-6 md:py-12">
      <div className="mx-auto max-w-5xl space-y-6 md:space-y-8">
        <ProfileHeader />
        <ProfileForm user={user} />
      </div>
    </main>
  );
}
