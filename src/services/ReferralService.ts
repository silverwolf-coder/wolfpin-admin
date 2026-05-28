import { ReferralRepository } from "../repositories/ReferralRepository";
import type {
  Referral,
  ReferralCommission,
  ReferralCommissionStatus,
} from "../types/referral.types";

export class ReferralService {
  static getReferrals(): Referral[] {
    return ReferralRepository.getReferrals();
  }

  static getCommissions(): ReferralCommission[] {
    return ReferralRepository.getCommissions();
  }

  static resetReferrals(): Referral[] {
    return ReferralRepository.resetReferrals();
  }

  static resetCommissions(): ReferralCommission[] {
    return ReferralRepository.resetCommissions();
  }

  static updateCommissionStatus(
    commissionId: string,
    status: ReferralCommissionStatus
  ): ReferralCommission {
    return ReferralRepository.updateCommissionStatus(commissionId, status);
  }

  static getTotalCommissionAmount(): number {
    return this.getCommissions().reduce(
      (total, commission) => total + commission.commissionAmount,
      0
    );
  }

  static getPaidCommissionAmount(): number {
    return this.getCommissions()
      .filter((commission) => commission.status === "paid")
      .reduce((total, commission) => total + commission.commissionAmount, 0);
  }
}