import { draft } from "./review";
import { bookFor } from "@/lib/routes";

/**
 * Pain Centre intake switch (Dec 2026: the clinic paused new referrals until further notice). While `open` is false
 * every Pain Centre page shows the notice, "Send a referral" buttons are hidden, the referral form drops the Pain
 * Centre option, and wait-time promises ("two to four weeks") are replaced. Set `open: true` to restore everything.
 */
export const painReferrals = {
  open: false,
  // Confirmed by the clinic, 3 December 2026.
  notice: "Our Pain Centre is not accepting new referrals until further notice.",
  sub: "Patients already in our care keep their follow-up and procedure visits. For pain care in the meantime, our family doctors can see you.",
  /** Short line for cards and the referral page. */
  short: "Not accepting new referrals until further notice.",
  viNotice: draft("Trung tâm Điều trị Đau tạm ngưng nhận giấy giới thiệu mới cho đến khi có thông báo mới."),
  viSub: draft("Bệnh nhân đang được chúng tôi chăm sóc vẫn giữ các lần tái khám và thủ thuật. Trong thời gian này, bác sĩ gia đình của chúng tôi có thể khám cho bạn."),
  faqA: draft("Our Pain Centre is not accepting new referrals until further notice, so we cannot give a booking time for new referrals. Questions about a referral already sent? Call 905-709-3222."),
  closing: draft("Our Pain Centre is not accepting new referrals until further notice. For pain care in the meantime, book a family medicine assessment. This page is general information, not medical advice. Results vary from person to person."),
};

/** Family medicine assessment for pain. While referrals are paused it no longer says it is the route to a Pain Centre referral. */
export const painAssessPage = painReferrals.open ? `${bookFor("family", "concern")}&reason=Pain%20Centre%20referral` : bookFor("family", "concern");
