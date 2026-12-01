import { prisma } from "../../../../lib/prisma";
import { uploadImage, removeImageByUrl } from "../../../../lib/cloudinary";
import type { UpdateProfileSchema } from "../auth.validation";

async function checkProfileUser(userId: string) {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user || user.deletedAt || !user.isVerified) {
    throw new Error("User account is unavailable");
  }
  return user;
}

async function removePreviousAvatar(avatar: string | null) {
  if (!avatar) return;
  try {
    await removeImageByUrl(avatar);
  } catch {
    // Keep the profile update successful if old image deletion fails.
  }
}

export async function updateProfileService(
  userId: string,
  body: UpdateProfileSchema,
) {
  await checkProfileUser(userId);
  const user = await prisma.user.update({
    where: { id: userId },
    data: { name: body.name, phone: body.phone || null },
    select: { id: true, name: true, email: true, phone: true, avatar: true },
  });
  return { message: "Profile updated successfully", user };
}

export async function uploadProfilePictureService(
  userId: string,
  file: Express.Multer.File,
) {
  const user = await checkProfileUser(userId);
  const uploaded = await uploadImage(file);
  try {
    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: { avatar: uploaded.secure_url },
      select: { id: true, name: true, email: true, phone: true, avatar: true },
    });
    await removePreviousAvatar(user.avatar);
    return {
      message: "Profile picture updated successfully",
      user: updatedUser,
    };
  } catch (error) {
    await removeImageByUrl(uploaded.secure_url);
    throw error;
  }
}
