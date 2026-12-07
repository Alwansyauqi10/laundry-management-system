import axios from "axios";
import { prisma } from "../../../lib/prisma";
import type { GoogleSchema } from "../auth.validation";

type GoogleProfile = {
  email?: string;
  email_verified?: boolean;
  name?: string;
  picture?: string;
};

const GOOGLE_USER_INFO_URL = "https://www.googleapis.com/oauth2/v3/userinfo";

async function getGoogleProfile(accessToken: string) {
  const response = await axios.get<GoogleProfile>(GOOGLE_USER_INFO_URL, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  const profile = response.data;

  if (!profile.email || profile.email_verified !== true) {
    throw new Error("Google account email is not verified");
  }

  return profile;
}

async function findGoogleUser(email: string) {
  return prisma.user.findUnique({
    where: { email },
  });
}

type GoogleUser = NonNullable<Awaited<ReturnType<typeof findGoogleUser>>>;

function validateGoogleUser(user: GoogleUser | null) {
  if (!user) return;

  if (user.deletedAt) {
    throw new Error("This account has been deleted");
  }

  if (user.provider !== "GOOGLE") {
    throw new Error("Please login using your email and password");
  }

  if (!user.isVerified) {
    throw new Error("Google account is not verified");
  }
}

async function createGoogleUser(profile: GoogleProfile, email: string) {
  return prisma.user.create({
    data: {
      name: profile.name?.trim() || email.split("@")[0],
      email,
      password: null,
      avatar: profile.picture ?? null,
      provider: "GOOGLE",
      isVerified: true,
    },
  });
}

export async function googleLoginService(body: GoogleSchema) {
  const profile = await getGoogleProfile(body.accessToken);
  const email = profile.email!.trim().toLowerCase();
  const existingUser = await findGoogleUser(email);

  validateGoogleUser(existingUser);

  const user = existingUser ?? (await createGoogleUser(profile, email));

  return {
    message: "Login successful",
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
    },
  };
}
