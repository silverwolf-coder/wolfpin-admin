import {
  dummyPointSettings,
  dummyReferralSettings,
  dummyTaxSettings,
} from "../data/settings.data";
import type {
  PointSetting,
  ReferralSetting,
  TaxSetting,
} from "../types/setting.types";

const TAX_STORAGE_KEY = "wolfpin_admin_tax_settings";
const POINT_STORAGE_KEY = "wolfpin_admin_point_settings";
const REFERRAL_SETTING_STORAGE_KEY = "wolfpin_admin_referral_settings";

export class SettingRepository {
  static getTaxSetting(): TaxSetting {
    const stored = localStorage.getItem(TAX_STORAGE_KEY);

    if (!stored) {
      this.resetTaxSetting();
      return dummyTaxSettings[0];
    }

    try {
      return JSON.parse(stored) as TaxSetting;
    } catch {
      this.resetTaxSetting();
      return dummyTaxSettings[0];
    }
  }

  static saveTaxSetting(setting: TaxSetting): TaxSetting {
    localStorage.setItem(TAX_STORAGE_KEY, JSON.stringify(setting));
    return setting;
  }

  static resetTaxSetting(): TaxSetting {
    const setting = dummyTaxSettings[0];
    localStorage.setItem(TAX_STORAGE_KEY, JSON.stringify(setting));
    return setting;
  }

  static getPointSetting(): PointSetting {
    const stored = localStorage.getItem(POINT_STORAGE_KEY);

    if (!stored) {
      this.resetPointSetting();
      return dummyPointSettings[0];
    }

    try {
      return JSON.parse(stored) as PointSetting;
    } catch {
      this.resetPointSetting();
      return dummyPointSettings[0];
    }
  }

  static savePointSetting(setting: PointSetting): PointSetting {
    localStorage.setItem(POINT_STORAGE_KEY, JSON.stringify(setting));
    return setting;
  }

  static resetPointSetting(): PointSetting {
    const setting = dummyPointSettings[0];
    localStorage.setItem(POINT_STORAGE_KEY, JSON.stringify(setting));
    return setting;
  }

  static getReferralSetting(): ReferralSetting {
    const stored = localStorage.getItem(REFERRAL_SETTING_STORAGE_KEY);

    if (!stored) {
      this.resetReferralSetting();
      return dummyReferralSettings[0];
    }

    try {
      return JSON.parse(stored) as ReferralSetting;
    } catch {
      this.resetReferralSetting();
      return dummyReferralSettings[0];
    }
  }

  static saveReferralSetting(setting: ReferralSetting): ReferralSetting {
    localStorage.setItem(REFERRAL_SETTING_STORAGE_KEY, JSON.stringify(setting));
    return setting;
  }

  static resetReferralSetting(): ReferralSetting {
    const setting = dummyReferralSettings[0];
    localStorage.setItem(REFERRAL_SETTING_STORAGE_KEY, JSON.stringify(setting));
    return setting;
  }
}