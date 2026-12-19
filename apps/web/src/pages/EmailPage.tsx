import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import useCurrentUser from "@/hooks/auth/useCurrentUser";
import useChangeEmail from "@/hooks/auth/useChangeEmail";

function EmailHeader() {
  return (
    <header className="flex items-center gap-4">
      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-[#1557C0]">
        <Mail size={26} />
      </div>
      <div>
        <h1 className="text-3xl font-bold text-[#102B55]">Email</h1>
        <p className="mt-1 text-gray-500">Manage your account email address</p>
      </div>
    </header>
  );
}

export default function EmailPage() {
  const { data: user, isLoading, error } = useCurrentUser();
  const [newEmail, setNewEmail] = useState("");
  const navigate = useNavigate();
  const changeEmail = useChangeEmail();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = newEmail.trim();
    if (!email || email.toLowerCase() === user?.email.toLowerCase()) return;

    changeEmail.mutate(email, {
      onSuccess: () => navigate("/profile/verify-change-email"),
    });
  }

  if (isLoading) {
    return <p className="p-8 text-center text-gray-500">Loading...</p>;
  }

  if (error || !user) {
    return (
      <p className="p-8 text-center text-red-600">Unable to load your email.</p>
    );
  }

  if (user.provider !== "CREDENTIAL") {
    return (
      <p className="p-8 text-center text-gray-500">
        Email changes are only available for email and password accounts.
      </p>
    );
  }

  return (
    <main className="space-y-8">
      <EmailHeader />

      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-2xl border border-gray-100 bg-white p-8 shadow-sm"
      >
        <div className="space-y-2">
          <Label htmlFor="currentEmail">Current Email</Label>
          <Input
            id="currentEmail"
            value={user.email}
            disabled
            className="h-14 bg-gray-100 text-gray-500"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="newEmail">New Email Address</Label>
          <Input
            id="newEmail"
            type="email"
            required
            value={newEmail}
            onChange={(event) => setNewEmail(event.target.value)}
            placeholder="Enter your new email address"
            className="h-14 bg-gray-50"
          />
        </div>

        <div className="flex justify-center border-t border-gray-100 pt-6 md:justify-start">
          <Button
            type="submit"
            disabled={
              !newEmail.trim() ||
              newEmail.trim().toLowerCase() === user.email.toLowerCase() ||
              changeEmail.isPending
            }
            className="bg-[#1557C0] px-8 text-white hover:bg-[#1049A5]"
          >
            {changeEmail.isPending ? "Sending Code..." : "Save Changes"}
          </Button>
        </div>
      </form>
    </main>
  );
}
