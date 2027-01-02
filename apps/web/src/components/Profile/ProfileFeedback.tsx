export function ProfileLoading() {
  return (
    <p className="p-6 text-center text-sm text-gray-500 md:p-8">
      Loading profile...
    </p>
  );
}

export function ProfileError() {
  return (
    <p className="p-6 text-center text-sm text-red-600 md:p-8">
      Unable to load your profile.
    </p>
  );
}
