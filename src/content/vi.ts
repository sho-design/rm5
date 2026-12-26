import { draft } from "./review";

/**
 * Vietnamese pages (November 2026). Every string is new and unreviewed: a fluent clinician must check the medical
 * wording, and the clinic must approve it, before launch (RM-HB-COMMS applies in Vietnamese too: plain, warm, no
 * superlatives, no outcome claims, sentence case). Facts come from the approved English pages; nothing new is added.
 * Addressed as "bạn" throughout; the reviewer may prefer "quý vị" for older readers.
 */

export const viChrome = {
  skip: draft("Đến nội dung chính"),
  nav: [
    { t: draft("Trang chủ"), k: "home" },
    { t: draft("Bệnh nhân mới"), k: "register" },
    { t: draft("Y khoa gia đình"), k: "family" },
    { t: draft("Điều trị đau"), k: "pain" },
    { t: draft("Truyền sắt"), k: "iron" },
    { t: draft("Thẩm mỹ"), k: "aesthetics" },
    { t: draft("Phục hồi"), k: "rehab" },
    { t: draft("Liên hệ"), k: "contact" },
  ] as const,
  navLabel: draft("Các trang tiếng Việt"),
  // Round 34: the Vietnamese pages had no text size control (a 66-year-old had to find it on the English footer).
  textControls: {
    group: draft("Cỡ chữ và độ tương phản"),
    size: draft("Cỡ chữ"),
    down: draft("Giảm cỡ chữ"),
    reset: draft("Cỡ chữ mặc định"),
    up: draft("Tăng cỡ chữ"),
    upMax: draft("Tăng cỡ chữ (đã lớn nhất)"),
    contrast: draft("Tương phản cao"),
  },
  book: draft("Đặt lịch hẹn"),
  english: "English",
  englishLabel: "Read this page in English",
  emergency: draft("Cấp cứu: gọi 911"),
  f: {
    family: draft("Y khoa gia đình"),
    pain: draft("Trung tâm điều trị đau"),
    iron: draft("Truyền sắt"),
    aesthetics: draft("Thẩm mỹ y khoa"),
    rehab: draft("Phục hồi chức năng"),
    services: draft("Dịch vụ"),
    patients: draft("Bệnh nhân"),
    register: draft("Đăng ký bệnh nhân mới"),
    contact: draft("Liên hệ"),
    book: draft("Đặt lịch hẹn"),
    english: draft("Trang tiếng Anh"),
    allSite: draft("Toàn bộ trang web"),
    fees: draft("Bảng phí"),
    privacy: draft("Chính sách quyền riêng tư"),
    accessibility: draft("Tiếp cận cho người khuyết tật"),
    showMap: draft("Xem bản đồ"),
    loadsMap: draft("Mở Google Maps"),
    soon: draft("Sắp khai trương"),
    navLabel: draft("Liên kết cuối trang"),
  },
  footerLead: draft("Phòng khám đa khoa do bác sĩ dẫn dắt tại Thornhill. Chăm sóc bằng tiếng Anh và tiếng Việt."),
  footerAll: draft("Các trang khác hiện chỉ có tiếng Anh."),
  footerAllLink: draft("Xem toàn bộ trang web (tiếng Anh) ›"),
  disclaimer: draft("Thông tin trên trang này chỉ để tham khảo và không thay thế lời khuyên y khoa. Restoration Medical nằm trên vùng đất truyền thống của các dân tộc Anishinaabe, Haudenosaunee và Wendat, và vùng đất theo hiệp ước của Mississaugas of the Credit."),
  hoursTitle: draft("Giờ mở cửa tại Thornhill"),
  address: draft("700 Centre St (bên trong Walmart), Thornhill, ON L4J 0A7"),
  directions: draft("Chỉ đường ›"),
  hours: [
    [draft("Thứ Hai, thứ Tư, thứ Năm"), draft("9 giờ sáng đến 4 giờ chiều")],
    [draft("Thứ Ba"), draft("3 giờ chiều đến 9 giờ tối")],
    [draft("Thứ Bảy"), draft("8 giờ sáng đến 4 giờ chiều")],
    [draft("Chủ Nhật"), draft("8 giờ sáng đến 2 giờ chiều")],
    [draft("Thứ Sáu"), draft("Nghỉ")],
  ] as [string, string][],
  phoneLabel: draft("Điện thoại"),
  faxLabel: "Fax",
  emailLabel: "Email",
  /** The online forms are in English for now. Built on the approved FAQ line about Vietnamese. */
  formsNote: draft("Mẫu đặt hẹn và đăng ký trực tuyến hiện bằng tiếng Anh. Bạn có thể chọn Tiếng Việt làm ngôn ngữ ưu tiên trong mẫu, hoặc gọi 905-709-3222 và xin nói chuyện bằng tiếng Việt."),
  orCall: draft("hoặc gọi 905-709-3222"),
  readMoreEn: draft("Đọc thêm (tiếng Anh) ›"),
  seeMore: draft("Xem thêm ›"),
  /** Shorter than "Đọc thêm (tiếng Anh) ›": the services lead already says the other pages are in English. */
  seeMoreEn: draft("Xem thêm (EN) ›"),
};

export const viHome = {
  title: draft("Restoration Medical, phòng khám nói tiếng Việt tại Thornhill"),
  description: draft("Y khoa gia đình, điều trị đau, truyền sắt, thẩm mỹ y khoa và phục hồi chức năng tại Thornhill. Cả hai bác sĩ và nhiều nhân viên nói tiếng Việt. Gọi 905-709-3222."),
  eyebrow: draft("Chăm sóc bằng tiếng Việt"),
  h1: draft("Bác sĩ nói tiếng Việt, ngay tại Thornhill."),
  lead: draft("Restoration Medical là phòng khám do bác sĩ dẫn dắt: y khoa gia đình, điều trị đau, truyền dịch, thẩm mỹ y khoa và phục hồi chức năng. Cả hai bác sĩ và nhiều nhân viên nói tiếng Việt."),
  cta2: draft("Gọi 905-709-3222"),
  pills: [draft("Hai bác sĩ nói tiếng Việt"), draft("Xét nghiệm máu tại chỗ"), draft("Mở tối thứ Ba và cuối tuần")],
  imgAlt: draft("Một gia đình nhiều thế hệ đi dạo trong công viên"),
  servicesTitle: draft("Chúng tôi có thể giúp gì."),
  servicesLead: draft("Năm dịch vụ dưới một mái nhà, dùng chung một hồ sơ bệnh án."),
  services: [
    { k: "family", t: draft("Y khoa gia đình"), d: draft("Khám tổng quát, bệnh mãn tính như huyết áp cao và tiểu đường, trẻ em, sức khỏe phụ nữ và nam giới. OHIP chi trả."), to: "viFamily" },
    { k: "pain", t: draft("Trung tâm điều trị đau"), d: draft("Tiêm phong bế thần kinh, tiêm điểm đau và tiêm khớp do bác sĩ thực hiện, có siêu âm hướng dẫn. OHIP chi trả khi có giấy giới thiệu của bác sĩ."), to: "viPain" },
    { k: "infusion", t: draft("Truyền dịch và truyền sắt"), d: draft("Truyền sắt cho người thiếu sắt, truyền dịch vitamin và tiêm vitamin như B12."), to: "viIron" },
    { k: "aesthetics", t: draft("Thẩm mỹ y khoa"), d: draft("Tư vấn, tiêm thẩm mỹ, chăm sóc da và laser, sau khi được đánh giá kỹ."), to: "viAesthetics" },
    { k: "rehab", t: draft("Phục hồi chức năng"), d: draft("Vật lý trị liệu, nắn chỉnh cột sống, xoa bóp trị liệu và vận động trị liệu."), to: "viRehab" },
  ],
  whyTitle: draft("Nói chuyện bằng ngôn ngữ của bạn."),
  why: [
    { t: draft("Từ lúc đặt hẹn đến khi tái khám"), d: draft("Lễ tân, điều dưỡng và bác sĩ đều có thể nói chuyện trực tiếp với bạn bằng tiếng Việt.") },
    { t: draft("Xét nghiệm máu ngay tại phòng khám"), d: draft("Lấy máu tại chỗ, không cần đi nơi khác.") },
    { t: draft("Siêu âm cầm tay không dây"), d: draft("Bác sĩ dùng máy siêu âm cầm tay Clarius để hướng dẫn mũi tiêm khi cần.") },
    { t: draft("Ngày sức khỏe phụ nữ"), d: draft("Chủ Nhật cuối cùng mỗi tháng, 8 giờ sáng đến 2 giờ chiều, xét nghiệm với điều dưỡng. Tất cả điều dưỡng của chúng tôi là nữ."), link: draft("Đặt chỗ (mẫu đơn tiếng Anh) ›"), to: "/book?service=family&visit=womensday&lang=vi" },
  ],
  doctorsTitle: draft("Bác sĩ của chúng tôi"),
  doctors: [
    { n: "Dr. Johnny Nguyen", r: draft("Giám đốc y khoa") },
    { n: "Dr. Joseph Truong", r: draft("Bác sĩ") },
  ],
  doctorsNote: draft("Cả hai bác sĩ đều nói tiếng Anh và tiếng Việt."),
  bandTitle: draft("Bạn là bệnh nhân mới?"),
  bandSub: draft("Đăng ký với bác sĩ gia đình. Chúng tôi xác nhận trong vòng 2 ngày làm việc."),
  bandCta: draft("Đăng ký bệnh nhân mới"),
};

export const viRegister = {
  title: draft("Đăng ký bệnh nhân mới"),
  description: draft("Đăng ký với bác sĩ gia đình nói tiếng Việt tại Restoration Medical, Thornhill. Chúng tôi xác nhận trong vòng 2 ngày làm việc."),
  eyebrow: draft("Bệnh nhân mới"),
  h1: draft("Đăng ký với bác sĩ gia đình."),
  lead: draft("Chỉ mất khoảng hai phút. Chúng tôi xác nhận trong vòng 2 ngày làm việc, rồi hẹn lần khám đầu tiên với bạn: buổi hẹn 20 phút để bác sĩ làm quen với bạn."),
  cta: draft("Mở mẫu đăng ký"),
  imgAlt: draft("Bác sĩ trò chuyện với bệnh nhân trong phòng khám"),
  stepsTitle: draft("Các bước."),
  steps: [
    { t: draft("Điền mẫu đăng ký"), d: draft("Mẫu trực tuyến bằng tiếng Anh, có chỗ chọn Tiếng Việt làm ngôn ngữ ưu tiên. Hoặc gọi chúng tôi, nhân viên nói tiếng Việt sẽ giúp bạn.") },
    { t: draft("Chúng tôi liên lạc lại"), d: draft("Trong vòng 2 ngày làm việc để xác nhận.") },
    { t: draft("Lần khám đầu tiên"), d: draft("Buổi hẹn 20 phút để bác sĩ tìm hiểu về bạn, tiền sử bệnh và thuốc bạn đang dùng.") },
  ],
  bringTitle: draft("Mang theo khi đến khám"),
  bring: [draft("Thẻ sức khỏe Ontario"), draft("Danh sách thuốc bạn đang dùng, hoặc mang theo hộp thuốc"), draft("Kết quả xét nghiệm hoặc giấy tờ y tế cũ, nếu có")],
  costTitle: draft("Chi phí"),
  cost: [
    { k: draft("Có thẻ OHIP"), v: draft("Khám bác sĩ được OHIP chi trả") },
    { k: draft("Không có OHIP"), v: draft("$100 cộng HST cho mỗi lần khám bác sĩ, có biên lai") },
    { k: draft("Thẻ tỉnh bang khác"), v: draft("Có thể được thanh toán liên tỉnh. Chúng tôi xác nhận trước buổi khám.") },
  ],
  bandTitle: draft("Bạn có câu hỏi trước khi đăng ký?"),
  bandSub: draft("Gọi chúng tôi và xin nói chuyện bằng tiếng Việt."),
  bandCta: draft("Gọi 905-709-3222"),
};

export const viIron = {
  title: draft("Truyền sắt tại Thornhill"),
  description: draft("Đánh giá thiếu sắt và truyền sắt tại Restoration Medical, Thornhill, bằng tiếng Việt. Đánh giá và xét nghiệm máu do OHIP chi trả."),
  eyebrow: draft("Truyền sắt"),
  h1: draft("Lúc nào cũng mệt? Thiếu sắt có thể là lý do."),
  lead: draft("Bắt đầu bằng một buổi đánh giá sắt với bác sĩ. Buổi đánh giá và xét nghiệm máu được OHIP chi trả. Nếu cần truyền sắt, bác sĩ sẽ lên kế hoạch cùng bạn."),
  cta: draft("Đặt hẹn đánh giá sắt"),
  imgAlt: draft("Điều dưỡng chuẩn bị truyền sắt cho bệnh nhân"),
  pills: [draft("Đánh giá do OHIP chi trả"), draft("Mỗi lần truyền khoảng 3 giờ")],
  stepsTitle: draft("Từ đánh giá đến truyền sắt."),
  steps: [
    { t: draft("Đánh giá và xét nghiệm máu"), d: draft("Với bác sĩ, vào bất kỳ ngày nào phòng khám mở cửa. OHIP chi trả.") },
    { t: draft("Kế hoạch của bạn"), d: draft("Thường là 3 lần truyền, đôi khi 1 hoặc 2 lần, theo chỉ định của bác sĩ.") },
    { t: draft("Ngày truyền"), d: draft("Mỗi lần khoảng 3 giờ, vào thứ Ba, thứ Bảy và Chủ Nhật.") },
  ],
  priceTitle: draft("Chi phí mỗi lần truyền."),
  priceLead: draft("Phí tự trả, đã gồm HST, có biên lai. Thường 3 lần, cách nhau 1 đến 2 tuần, theo chỉ định của bác sĩ. Buổi đánh giá và xét nghiệm máu do OHIP chi trả."),
  prices: [
    { t: draft("Venofer (sắt sucrose) 300 mg"), d: draft("Do phòng khám cung cấp. Loại được dùng nhiều nhất."), p: "$400" },
    { t: draft("Monoferric 500 mg"), d: draft("Do phòng khám cung cấp."), p: "$550" },
    { t: draft("Chỉ phí truyền"), d: draft("Khi bạn mang theo sắt của mình."), p: "$250" },
  ],
  perVisit: draft("mỗi lần"),
  timesTitle: draft("Giờ bắt đầu muộn nhất"),
  times: [
    { k: draft("Thứ Ba"), v: draft("6:30 tối") },
    { k: draft("Thứ Bảy"), v: draft("1 giờ chiều") },
    { k: draft("Chủ Nhật"), v: draft("11 giờ sáng") },
  ],
  bandTitle: draft("Bắt đầu bằng một buổi đánh giá sắt."),
  bandSub: draft("Bác sĩ xem xét triệu chứng và kết quả xét nghiệm máu, rồi cùng bạn quyết định bước tiếp theo."),
};

/** Family medicine in Vietnamese. Facts from the approved English pages and the clinic facts; every line is draft. */
export const viFamily = {
  title: draft("Y khoa gia đình tại Thornhill"),
  description: draft("Bác sĩ gia đình nói tiếng Việt tại Restoration Medical, Thornhill. Nhận bệnh nhân mới, OHIP chi trả."),
  eyebrow: draft("Y khoa gia đình"),
  h1: draft("Bác sĩ gia đình của bạn, lâu dài."),
  lead: draft("Khám tổng quát, bệnh mãn tính, trẻ em, sức khỏe phụ nữ và nam giới, xét nghiệm máu ngay tại phòng khám. Cả hai bác sĩ đều nói tiếng Việt. OHIP chi trả."),
  cta: draft("Đăng ký bệnh nhân mới"),
  cta2: draft("Đặt lịch hẹn"),
  imgAlt: draft("Bác sĩ gia đình khám cho một em bé cùng bố"),
  pills: [draft("Nhận bệnh nhân mới"), draft("OHIP chi trả"), draft("Nói tiếng Việt")],
  helpTitle: draft("Chúng tôi chăm sóc những gì."),
  help: [
    { t: draft("Khám tổng quát và tầm soát"), d: draft("Khám sức khỏe định kỳ, tầm soát ung thư và tiêm chủng, kể cả cúm.") },
    { t: draft("Bệnh mãn tính"), d: draft("Huyết áp cao, tiểu đường, mỡ máu, tuyến giáp và hen suyễn, theo dõi đều đặn.") },
    { t: draft("Trẻ em và thanh thiếu niên"), d: draft("Khám em bé, tiêm chủng, giấy tờ cho trường học và khám khi bị ốm.") },
    { t: draft("Sức khỏe phụ nữ"), d: draft("Xét nghiệm Pap do điều dưỡng thực hiện. Tất cả điều dưỡng của chúng tôi là nữ.") },
    { t: draft("Xét nghiệm máu và điện tâm đồ"), d: draft("Lấy máu ngay tại phòng khám. Xét nghiệm cần nhịn ăn nên đặt trước 10 giờ sáng.") },
    { t: draft("Gia hạn đơn thuốc"), d: draft("Dành cho bệnh nhân hiện tại. Cho chúng tôi hai ngày làm việc.") },
  ],
  // Round 30: vaccine questions were a dead end in Vietnamese. Same facts as the English vaccines page, then a link.
  vaccines: {
    t: draft("Tiêm chủng cho cả gia đình"),
    d: draft(
      "Mỗi người cần một lịch hẹn riêng, nên đặt liền nhau cho cả nhà. Vắc xin zona được chi trả từ 65 đến hết 70 tuổi. Đã tiêm ở nước khác? Mang theo mọi giấy tờ tiêm chủng bạn có. Cập nhật thẻ vàng tiêm chủng đôi khi cần thêm thời gian.",
    ),
    link: draft("Xem trang tiêm chủng (tiếng Anh)"),
  },
  stepsTitle: draft("Trở thành bệnh nhân của chúng tôi."),
  steps: [
    { t: draft("Gửi mẫu đăng ký"), d: draft("Trực tuyến (bằng tiếng Anh) hoặc gọi điện và xin nói tiếng Việt.") },
    { t: draft("Chúng tôi xác nhận"), d: draft("Trong vòng 2 ngày làm việc.") },
    { t: draft("Lần khám đầu tiên"), d: draft("Một buổi hẹn 20 phút để gặp bác sĩ của bạn.") },
  ],
  factsTitle: draft("Điều cần biết"),
  facts: [
    { k: draft("Bác sĩ"), v: draft("Dr. Johnny Nguyen và Dr. Joseph Truong, cả hai nói tiếng Việt") },
    { k: draft("Bác sĩ nữ"), v: draft("Hiện chưa có. Điều dưỡng nữ đảm nhận phần lớn chăm sóc sức khỏe phụ nữ") },
    { k: draft("Ngày sức khỏe phụ nữ"), v: draft("Chủ Nhật cuối cùng mỗi tháng, 8 giờ sáng đến 2 giờ chiều") },
    { k: draft("Khám trong ngày"), v: draft("Khám bác sĩ không đặt trong ngày. Xét nghiệm máu có thể đặt trong ngày") },
    { k: draft("Không có OHIP"), v: draft("$100 cộng HST cho một lần khám bác sĩ") },
  ],
  bandTitle: draft("Bạn cần bác sĩ gia đình?"),
  bandSub: draft("Đăng ký với chúng tôi. Chúng tôi xác nhận trong vòng 2 ngày làm việc."),
};

/** The Pain Centre in Vietnamese. Physician referral framing, never self-referral; every line is draft. */
export const viPain = {
  title: draft("Trung tâm điều trị đau tại Thornhill"),
  description: draft("Thủ thuật điều trị đau do bác sĩ thực hiện, có siêu âm hướng dẫn, tại Restoration Medical, Thornhill. OHIP chi trả khi có giấy giới thiệu của bác sĩ."),
  eyebrow: draft("Trung tâm điều trị đau"),
  h1: draft("Điều trị đau do bác sĩ thực hiện."),
  lead: draft("Thủ thuật tiêm để giảm đau lưng, cổ, khớp và đau thần kinh, có siêu âm hướng dẫn. OHIP chi trả khi có giấy giới thiệu của bác sĩ. Bác sĩ nói tiếng Việt."),
  cta: draft("Chưa có giấy giới thiệu? Khám bác sĩ gia đình"),
  imgAlt: draft("Bác sĩ dùng máy siêu âm cầm tay để hướng dẫn mũi tiêm"),
  pills: [draft("OHIP chi trả khi có giấy giới thiệu"), draft("Siêu âm cầm tay không dây")],
  referredTitle: draft("Đã có giấy giới thiệu?"),
  referredBody: draft("Bạn không cần đặt hẹn. Chúng tôi sẽ gọi cho bạn, thường trong vòng 2 đến 4 tuần sau khi nhận được giấy giới thiệu. Sau 4 tuần chưa nhận được cuộc gọi? Hãy gọi 905-709-3222 để chúng tôi kiểm tra."),
  noReferralTitle: draft("Chưa có giấy giới thiệu?"),
  noReferralBody: draft("Bác sĩ gia đình của chúng tôi có thể khám và giới thiệu bạn ngay tại phòng khám."),
  procTitle: draft("Các thủ thuật."),
  procs: [
    { t: draft("Đau lưng và cổ"), d: draft("Tiêm phong bế thần kinh, tiêm khớp mặt và phong bế nhánh giữa.") },
    { t: draft("Đau khớp"), d: draft("Tiêm khớp gối, hông và vai, có siêu âm hướng dẫn.") },
    { t: draft("Đau thần kinh và đau đầu"), d: draft("Phong bế thần kinh, kể cả phong bế thần kinh chẩm khi phù hợp.") },
    { t: draft("Đau cơ"), d: draft("Tiêm điểm đau vào vùng cơ căng cứng.") },
  ],
  procNote: draft("Bác sĩ dùng máy siêu âm cầm tay không dây Clarius. Chúng tôi không dùng X-quang."),
  stepsTitle: draft("Lần khám đầu tiên."),
  steps: [
    { t: draft("Giấy giới thiệu"), d: draft("Bác sĩ của bạn gửi giấy giới thiệu. Chúng tôi gọi cho bạn để đặt hẹn.") },
    { t: draft("Đánh giá"), d: draft("Khoảng 20 phút với bác sĩ: tiền sử, khám và xem kết quả chụp chiếu.") },
    { t: draft("Thủ thuật"), d: draft("Thường dưới 20 phút. Đa số người tự lái xe về được; một số phong bế thần kinh cần người đưa về.") },
  ],
  bringTitle: draft("Mang theo"),
  bring: [
    { k: draft("Thẻ"), v: draft("Thẻ sức khỏe Ontario") },
    { k: draft("Giấy tờ"), v: draft("Giấy giới thiệu và kết quả chụp chiếu, nếu có") },
    { k: draft("Thuốc"), v: draft("Danh sách thuốc đang dùng, kể cả thuốc chống đông máu") },
  ],
  bandTitle: draft("Đau nhưng chưa có giấy giới thiệu?"),
  bandSub: draft("Đặt hẹn khám bác sĩ gia đình. Bác sĩ sẽ khám và giới thiệu bạn đến Trung tâm điều trị đau nếu phù hợp."),
  // While new referrals are paused (content/pain-referrals.ts), matching the English closing band.
  pausedCta: draft("Đặt hẹn khám bác sĩ gia đình"),
  pausedBandTitle: draft("Cần chăm sóc cơn đau trong thời gian này?"),
  pausedBandSub: draft("Trung tâm Điều trị Đau tạm ngưng nhận giấy giới thiệu mới cho đến khi có thông báo mới. Trong thời gian này, hãy đặt hẹn khám bác sĩ gia đình."),
  pausedHome: draft("Hiện tạm ngưng nhận giấy giới thiệu mới."),
};

/** Medical Aesthetics in Vietnamese. Nurse-led consult, physician when needed; prices at the consult; draft. */
export const viAesthetics = {
  title: draft("Thẩm mỹ y khoa tại Thornhill"),
  description: draft("Thẩm mỹ y khoa tại Restoration Medical, Thornhill: tư vấn miễn phí, tiêm thẩm mỹ, laser, chăm sóc da và PRP cho tóc thưa. Giá được báo bằng văn bản khi tư vấn."),
  eyebrow: draft("Thẩm mỹ y khoa"),
  h1: draft("Thẩm mỹ y khoa, có bác sĩ giám sát."),
  lead: draft("Mọi kế hoạch bắt đầu bằng một buổi tư vấn miễn phí với điều dưỡng. Bác sĩ tham gia khi tình trạng của bạn cần. Giá được báo bằng văn bản trước khi làm."),
  cta: draft("Đặt hẹn tư vấn miễn phí"),
  imgAlt: draft("Điều dưỡng thẩm mỹ tư vấn cho bệnh nhân"),
  pills: [draft("Tư vấn miễn phí"), draft("Có thể đặt trong ngày"), draft("Nói tiếng Việt")],
  famTitle: draft("Các nhóm điều trị."),
  fams: [
    { k: "injectables", t: draft("Tiêm thẩm mỹ"), d: draft("Tiêm làm mờ nếp nhăn, chất làm đầy và chất kích thích collagen, theo chỉ định của bác sĩ.") },
    { k: "regenerative", t: draft("Tái tạo da và tóc"), d: draft("PRP và PRF từ máu của chính bạn, cho da mặt hoặc cho da đầu khi tóc thưa. PDRN và exosome cho làn da.") },
    { k: "energy", t: draft("Laser và sóng cao tần"), d: draft("Săn chắc da bằng sóng cao tần không kim (XERF), laser CO₂, PicoSure cho sắc tố và Clarity II, kể cả triệt lông.") },
    { k: "plasma", t: draft("Plasma và tổn thương da"), d: draft("PlexR Plus cho mí mắt không cần rạch, và loại bỏ mạch máu nhỏ, mụn thịt.") },
    { k: "facials", t: draft("Chăm sóc da mặt và peel"), d: draft("HydraFacial, peel y khoa và các dịch vụ thêm như đèn đỏ.") },
    { k: "skin", t: draft("Kế hoạch chăm sóc da"), d: draft("Sản phẩm chăm sóc da y khoa được kê theo da của bạn, xem lại khi da thay đổi.") },
  ],
  stepsTitle: draft("Cách bắt đầu."),
  steps: [
    { t: draft("Tư vấn miễn phí"), d: draft("Khoảng 20 phút với điều dưỡng, có bác sĩ khi cần. Chúng tôi sàng lọc trước khi điều trị.") },
    { t: draft("Kế hoạch bằng văn bản"), d: draft("Kèm giá, chưa gồm HST. Bạn quyết định khi nào sẵn sàng, không áp lực.") },
    { t: draft("Điều trị"), d: draft("Ngay tại buổi tư vấn hoặc vào ngày khác. Có thể đặt trong ngày.") },
  ],
  factsTitle: draft("Điều cần biết"),
  facts: [
    { k: draft("Chi phí"), v: draft("Tự trả, không do OHIP chi trả. Giá báo bằng văn bản khi tư vấn") },
    { k: draft("Ai thực hiện"), v: draft("Điều dưỡng và bác sĩ, dưới sự giám sát của bác sĩ") },
    { k: draft("Không phù hợp khi"), v: draft("Đang mang thai hoặc cho con bú, và một số bệnh hoặc thuốc. Chúng tôi sẽ nói rõ") },
    { k: draft("Thẻ quà tặng"), v: draft("Thẻ quà tặng Square dùng được cho mọi dịch vụ tự trả") },
  ],
  bandTitle: draft("Bắt đầu bằng một buổi tư vấn."),
  bandSub: draft("Miễn phí. Nếu một phương pháp không phù hợp với bạn, chúng tôi sẽ nói thẳng và gợi ý cách khác."),
};

/** Rehab and Recovery in Vietnamese. Prices from the clinic (no HST on physio or chiro); draft. */
export const viRehab = {
  title: draft("Phục hồi chức năng tại Thornhill"),
  description: draft("Vật lý trị liệu, nắn chỉnh cột sống, xoa bóp trị liệu và vận động trị liệu tại Restoration Medical, Thornhill. Thanh toán trực tiếp với hầu hết các hãng bảo hiểm."),
  eyebrow: draft("Phục hồi chức năng"),
  h1: draft("Trở lại với những việc bạn yêu thích."),
  lead: draft("Vật lý trị liệu, nắn chỉnh cột sống, xoa bóp và vận động trị liệu dưới một mái nhà, cùng bác sĩ khi cần. Không cần giấy giới thiệu nếu tự trả."),
  cta: draft("Đặt hẹn đánh giá"),
  imgAlt: draft("Chuyên viên vật lý trị liệu hướng dẫn bài tập cho bệnh nhân"),
  pills: [draft("Thanh toán trực tiếp với bảo hiểm"), draft("Tai nạn xe và WSIB")],
  svcTitle: draft("Dịch vụ."),
  svcs: [
    { t: draft("Vật lý trị liệu"), d: draft("Đánh giá, điều trị bằng tay và bài tập tại nhà cho lưng, cổ, khớp và chấn thương thể thao.") },
    { t: draft("Nắn chỉnh cột sống"), d: draft("Cho đau lưng, cổ và đau đầu do căng cơ.") },
    { t: draft("Xoa bóp trị liệu"), d: draft("Buổi 25 hoặc 55 phút.") },
    { t: draft("Vận động trị liệu"), d: draft("Bài tập có hướng dẫn để lấy lại sức và vận động.") },
  ],
  priceTitle: draft("Chi phí"),
  prices: [
    { k: draft("Đánh giá vật lý trị liệu hoặc nắn chỉnh"), v: draft("$135, không tính HST") },
    { k: draft("Điều trị vật lý trị liệu hoặc nắn chỉnh"), v: draft("$100, không tính HST") },
    { k: draft("Xoa bóp trị liệu"), v: draft("Từ $95, buổi 25 hoặc 55 phút") },
    { k: draft("Bảo hiểm"), v: draft("Thanh toán trực tiếp với hầu hết các hãng bảo hiểm lớn, có biên lai") },
  ],
  claimsTitle: draft("Sau tai nạn xe hoặc tai nạn lao động?"),
  claims: [
    { t: draft("Tai nạn xe (MVA)"), d: draft("Không phải trả trước. Chưa có số hồ sơ cũng được, chúng tôi giúp bạn mở hồ sơ.") },
    { t: draft("Tai nạn lao động (WSIB)"), d: draft("Mang theo số hồ sơ nếu có, và tên cùng liên lạc của chủ lao động.") },
  ],
  bandTitle: draft("Bắt đầu bằng một buổi đánh giá."),
  bandSub: draft("45 phút với chuyên viên. Bạn ra về với một kế hoạch và bài tập tại nhà."),
};

export const viContact = {
  title: draft("Liên hệ"),
  description: draft("Liên hệ Restoration Medical, Thornhill, bằng tiếng Việt. Gọi 905-709-3222, fax 905-761-7306 hoặc email contact@restorationmedical.ca."),
  eyebrow: draft("Liên hệ"),
  h1: draft("Liên hệ với chúng tôi."),
  lead: draft("Gọi điện và xin nói chuyện bằng tiếng Việt. Chúng tôi trả lời trong giờ mở cửa."),
  callSub: draft("Xin nói tiếng Việt"),
  emailSub: draft("Không gửi thông tin y tế qua email"),
  faxSub: draft("Cho bác sĩ và nhà thuốc"),
  visitTitle: draft("Đến phòng khám"),
  visitNote: draft("Phòng khám nằm bên trong Walmart, có bãi đậu xe miễn phí."),
  emergencyTitle: draft("Trường hợp khẩn cấp"),
  emergency: draft("Nếu là trường hợp khẩn cấp, hãy gọi 911 hoặc đến phòng cấp cứu gần nhất. Để được tư vấn sức khỏe bất cứ lúc nào, ngày hay đêm, gọi Health811 ở số 811."),
  mapleTitle: draft("Maple, sắp mở cửa"),
  maple: draft("2620 Rutherford Rd, Unit 105 đến 107, Maple, ON L4K 0H1. Chưa có ngày mở cửa."),
};
