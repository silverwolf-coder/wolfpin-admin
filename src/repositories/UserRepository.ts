import { dummyUsers } from "../data/users.data";
import type { User } from "../types/user.types";

const USER_STORAGE_KEY = "wolfpin_admin_users";

export class UserRepository {
  static getUsers(): User[] {
    const storedUsers = localStorage.getItem(USER_STORAGE_KEY);

    if (!storedUsers) {
      this.seedUsers();
      return dummyUsers;
    }

    try {
      return JSON.parse(storedUsers) as User[];
    } catch {
      this.seedUsers();
      return dummyUsers;
    }
  }

  static saveUsers(users: User[]): void {
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(users));
  }

  static seedUsers(): void {
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(dummyUsers));
  }

  static resetUsers(): User[] {
    this.seedUsers();
    return dummyUsers;
  }

  static getUserById(userId: string): User | undefined {
    return this.getUsers().find((user) => user.id === userId);
  }

  static getUserByReferralCode(referralCode: string): User | undefined {
    return this.getUsers().find(
      (user) => user.referralCode.toUpperCase() === referralCode.toUpperCase()
    );
  }

  static createUser(user: User): User {
    const users = this.getUsers();
    this.saveUsers([user, ...users]);
    return user;
  }

  static updateUser(userId: string, updatedUser: User): User {
    const users = this.getUsers();

    const nextUsers = users.map((user) => {
      if (user.id !== userId) {
        return user;
      }

      return updatedUser;
    });

    this.saveUsers(nextUsers);

    return updatedUser;
  }

  static deleteUser(userId: string): void {
    const nextUsers = this.getUsers().filter((user) => user.id !== userId);
    this.saveUsers(nextUsers);
  }

  static isEmailExists(email: string, ignoredUserId?: string): boolean {
    return this.getUsers().some((user) => {
      if (ignoredUserId && user.id === ignoredUserId) {
        return false;
      }

      return user.email.toLowerCase() === email.toLowerCase();
    });
  }
}