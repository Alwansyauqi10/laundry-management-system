export default function ProfileHeader() {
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
