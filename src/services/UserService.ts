import { UserRepository } from "../repositories/UserRepository";
import type { User, UserForm, UserValidationResult } from "../types/user.types";
import { generateReferralCode } from "../utils/generateReferralCode";

function getNow(): string {
  return new Date().toISOString();
}

export class UserService {
  static getUsers(): User[] {
    return UserRepository.getUsers().sort((firstUser, secondUser) =>
      firstUser.name.localeCompare(secondUser.name)
    );
  }

  static getUserById(userId: string): User | undefined {
    return UserRepository.getUserById(userId);
  }

  static getReferralUsers(referrerUserId: string): User[] {
    return this.getUsers().filter(
      (user) => user.referredByUserId === referrerUserId
    );
  }

  static createUser(form: UserForm): User {
    const now = getNow();

    const newUser: User = {
      id: `user-${Date.now()}`,
      name: form.name,
      email: form.email,
      phone: form.phone,
      avatarUrl: form.avatarUrl,
      referralCode: generateReferralCode(form.name),

      pointsBalance: Number(form.pointsBalance),

      referralBalance: Number(form.referralBalance),
      totalReferralEarned: Number(form.referralBalance),
      totalReferralWithdrawn: 0,

      totalSpent: 0,
      totalOrders: 0,

      isActive: form.isActive,
      createdAt: now,
      updatedAt: now,
    };

    return UserRepository.createUser(newUser);
  }

  static updateUser(userId: string, form: UserForm): User {
    const currentUser = UserRepository.getUserById(userId);

    if (!currentUser) {
      throw new Error("User tidak ditemukan.");
    }

    const updatedUser: User = {
      ...currentUser,
      name: form.name,
      email: form.email,
      phone: form.phone,
      avatarUrl: form.avatarUrl,
      pointsBalance: Number(form.pointsBalance),
      referralBalance: Number(form.referralBalance),
      isActive: form.isActive,
      updatedAt: getNow(),
    };

    return UserRepository.updateUser(userId, updatedUser);
  }

  static withdrawReferralBalance(userId: string): User {
    const currentUser = UserRepository.getUserById(userId);

    if (!currentUser) {
      throw new Error("User tidak ditemukan.");
    }

    if (currentUser.referralBalance <= 0) {
      throw new Error("Saldo referral user sudah 0.");
    }

    const updatedUser: User = {
      ...currentUser,
      totalReferralWithdrawn:
        currentUser.totalReferralWithdrawn + currentUser.referralBalance,
      referralBalance: 0,
      updatedAt: getNow(),
    };

    return UserRepository.updateUser(userId, updatedUser);
  }

  static deleteUser(userId: string): void {
    UserRepository.deleteUser(userId);
  }

  static resetUsers(): User[] {
    return UserRepository.resetUsers();
  }

  static validateUserForm(
    form: UserForm,
    ignoredUserId?: string
  ): UserValidationResult {
    const errors: UserValidationResult["errors"] = {};

    if (!form.name.trim()) {
      errors.name = "Nama user wajib diisi.";
    }

    if (!form.email.trim()) {
      errors.email = "Email wajib diisi.";
    } else if (!form.email.includes("@")) {
      errors.email = "Format email tidak valid.";
    } else if (UserRepository.isEmailExists(form.email, ignoredUserId)) {
      errors.email = "Email sudah digunakan user lain.";
    }

    if (Number(form.pointsBalance) < 0) {
      errors.pointsBalance = "Point tidak boleh negatif.";
    }

    if (Number(form.referralBalance) < 0) {
      errors.referralBalance = "Saldo referral tidak boleh negatif.";
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors,
    };
  }
}