import { SettingRepository } from "../repositories/SettingRepository";
import type {
  PointSetting,
  ReferralSetting,
  TaxSetting,
} from "../types/setting.types";

function getNow(): string {
  return new Date().toISOString();
}

export class SettingService {
  static getTaxSetting(): TaxSetting {
    return SettingRepository.getTaxSetting();
  }

  static updateTaxSetting(setting: TaxSetting): TaxSetting {
    return SettingRepository.saveTaxSetting({
      ...setting,
      rate: Number(setting.rate),
      updatedAt: getNow(),
    });
  }

  static resetTaxSetting(): TaxSetting {
    return SettingRepository.resetTaxSetting();
  }

  static getPointSetting(): PointSetting {
    return SettingRepository.getPointSetting();
  }

  static updatePointSetting(setting: PointSetting): PointSetting {
    return SettingRepository.savePointSetting({
      ...setting,
      amountStep: Number(setting.amountStep),
      pointsPerStep: Number(setting.pointsPerStep),
      updatedAt: getNow(),
    });
  }

  static resetPointSetting(): PointSetting {
    return SettingRepository.resetPointSetting();
  }

  static getReferralSetting(): ReferralSetting {
    return SettingRepository.getReferralSetting();
  }

  static updateReferralSetting(setting: ReferralSetting): ReferralSetting {
    return SettingRepository.saveReferralSetting({
      ...setting,
      commissionValue: Number(setting.commissionValue),
      rewardPointsForReferrer: Number(setting.rewardPointsForReferrer),
      rewardPointsForReferred: Number(setting.rewardPointsForReferred),
      updatedAt: getNow(),
    });
  }

  static resetReferralSetting(): ReferralSetting {
    return SettingRepository.resetReferralSetting();
  }
}