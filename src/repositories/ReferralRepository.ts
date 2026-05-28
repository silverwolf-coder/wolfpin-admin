import {
  dummyReferralCommissions,
  dummyReferrals,
} from "../data/referrals.data";
import type {
  Referral,
  ReferralCommission,
  ReferralCommissionStatus,
} from "../types/referral.types";

const REFERRAL_STORAGE_KEY = "wolfpin_admin_referrals";
const COMMISSION_STORAGE_KEY = "wolfpin_admin_referral_commissions";

export class ReferralRepository {
  static getReferrals(): Referral[] {
    const stored = localStorage.getItem(REFERRAL_STORAGE_KEY);

    if (!stored) {
      this.seedReferrals();
      return dummyReferrals;
    }

    try {
      return JSON.parse(stored) as Referral[];
    } catch {
      this.seedReferrals();
      return dummyReferrals;
    }
  }

  static saveReferrals(referrals: Referral[]): void {
    localStorage.setItem(REFERRAL_STORAGE_KEY, JSON.stringify(referrals));
  }

  static seedReferrals(): void {
    localStorage.setItem(REFERRAL_STORAGE_KEY, JSON.stringify(dummyReferrals));
  }

  static resetReferrals(): Referral[] {
    this.seedReferrals();
    return dummyReferrals;
  }

  static getCommissions(): ReferralCommission[] {
    const stored = localStorage.getItem(COMMISSION_STORAGE_KEY);

    if (!stored) {
      this.seedCommissions();
      return dummyReferralCommissions;
    }

    try {
      return JSON.parse(stored) as ReferralCommission[];
    } catch {
      this.seedCommissions();
      return dummyReferralCommissions;
    }
  }

  static saveCommissions(commissions: ReferralCommission[]): void {
    localStorage.setItem(COMMISSION_STORAGE_KEY, JSON.stringify(commissions));
  }

  static seedCommissions(): void {
    localStorage.setItem(
      COMMISSION_STORAGE_KEY,
      JSON.stringify(dummyReferralCommissions)
    );
  }

  static resetCommissions(): ReferralCommission[] {
    this.seedCommissions();
    return dummyReferralCommissions;
  }

  static updateCommissionStatus(
    commissionId: string,
    status: ReferralCommissionStatus
  ): ReferralCommission {
    const commissions = this.getCommissions();

    const nextCommissions = commissions.map((commission) => {
      if (commission.id !== commissionId) {
        return commission;
      }

      return {
        ...commission,
        status,
        paidAt: status === "paid" ? new Date().toISOString() : commission.paidAt,
      };
    });

    this.saveCommissions(nextCommissions);

    const updatedCommission = nextCommissions.find(
      (commission) => commission.id === commissionId
    );

    if (!updatedCommission) {
      throw new Error("Commission tidak ditemukan.");
    }

    return updatedCommission;
  }
}