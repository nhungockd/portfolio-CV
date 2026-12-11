export type Category =
  | 'Email'
  | 'Landing & Sales Page'
  | 'Squeeze Page'
  | 'Quảng cáo Facebook'
  | 'Blog & Website'

export interface Sample {
  id: string
  category: Category
  featured: boolean
  industry: string
  title: string
  summary: string
  body: string // đoạn cách nhau bằng dòng trống; dòng bắt đầu bằng "## " là tiêu đề nhỏ
  why: string
}

export const categories: ('Tất cả' | Category)[] = [
  'Tất cả',
  'Email',
  'Landing & Sales Page',
  'Squeeze Page',
  'Quảng cáo Facebook',
  'Blog & Website',
]

export const samples: Sample[] = [
  {
    id: 'lua-diu-welcome',
    category: 'Email',
    featured: true,
    industry: 'Mỹ phẩm · Lúa Dịu',
    title: 'Chuỗi 5 email chào mừng — Lúa Dịu',
    summary:
      'Chăm sóc da nhạy cảm. Năm email dẫn khách mới từ lời chào, mã giảm giá đến cách đọc bảng thành phần và quy trình dùng.',
    body: `## Email 1 · Chào mừng + mã LUADIU10
Tiêu đề: Chào bạn, da bạn có thể bắt đầu thở nhẹ hơn rồi
Xem trước: Mã LUADIU10 dành riêng cho đơn đầu tiên.

Chào bạn,

Cảm ơn bạn đã ghé Lúa Dịu. Mình đoán bạn ở đây vì da từng đỏ rát, châm chích sau khi thử một sản phẩm mới. Nếu đúng, bạn không một mình.

Trong vài ngày tới, mình sẽ gửi bạn 4 email ngắn: cách đọc bảng thành phần, một quy trình 3 bước tối giản, và giải đáp những câu hỏi da nhạy cảm hay gặp.

Để bắt đầu nhẹ nhàng, đây là mã giảm 10% cho đơn đầu tiên: LUADIU10.

[Xem sản phẩm]

Lúa Dịu

## Email 2 · Đọc 3 dòng đầu bảng thành phần
Tiêu đề: Chỉ cần đọc 3 dòng đầu của bảng thành phần
Xem trước: Cách nhìn nhanh trước khi bạn bỏ tiền vào giỏ hàng.

Thành phần được liệt kê theo thứ tự từ nhiều đến ít. Vì vậy 3 dòng đầu cho bạn biết sản phẩm chủ yếu được làm từ gì.

Khi cầm một lọ mới, bạn thử hỏi: 3 dòng đầu có nước, chất làm dịu hay chất tạo hương? Có thành phần nào từng làm da bạn khó chịu không?

Cách này không thay thế ý kiến của bác sĩ da liễu, nhưng giúp bạn bớt mua theo cảm tính.

[Đọc bảng thành phần của Lúa Dịu]

## Email 3 · Quy trình 3 bước
Tiêu đề: 3 bước, 5 phút, không cần nhớ nhiều
Xem trước: Làm sạch, cấp ẩm, bảo vệ.

Da nhạy cảm thường không cần nhiều bước. Mình gợi ý một thứ tự đơn giản:

1. Làm sạch bằng sữa rửa mặt dịu nhẹ.
2. Cấp ẩm bằng kem dưỡng.
3. Ban ngày, thêm kem chống nắng.

Bạn thử một sản phẩm mới mỗi lần, cách nhau vài ngày, để biết da phản ứng với thứ gì.

[Xem bộ 3 bước]

## Email 4 · FAQ da nhạy cảm
Tiêu đề: 4 câu hỏi về da nhạy cảm mình nhận nhiều nhất
Xem trước: Có cần thử trước ở vùng da nhỏ không?

• Có nên thử trước không? Có. Bôi một lượng nhỏ ở vùng da gần tai, đợi 24 giờ.
• Da đang đỏ thì dùng được không? Nếu da đang tổn thương hay viêm, bạn nên hỏi bác sĩ da liễu trước.
• Bao lâu thì biết hợp hay không? Mỗi người một khác, bạn nên quan sát ít nhất vài tuần.
• Có phải càng nhiều bước càng tốt? Không, thường ngược lại.

Còn câu hỏi nào, bạn cứ trả lời thẳng email này.

## Email 5 · Nhắc hết hạn mã
Tiêu đề: Mã LUADIU10 hết hạn vào cuối tuần
Xem trước: Nếu bạn vẫn đang cân nhắc, đây là lời nhắc nhỏ.

Chào bạn,

Mã LUADIU10 sẽ hết hạn vào Chủ nhật. Nếu bạn vẫn đang cân nhắc, mình tóm lại: sản phẩm ít thành phần, quy trình 3 bước, và bạn có thể đọc toàn bộ bảng thành phần trước khi mua.

Nếu chưa phải lúc, cũng không sao. Mình vẫn ở đây.

[Dùng mã LUADIU10]`,
    why: 'Người có da nhạy cảm thường đã bị “bỏng” vì lời hứa quá tay, nên chuỗi này đi từ đồng cảm, đến giáo dục, rồi mới tới nhắc mã. Mình tránh hứa công dụng không có bằng chứng và luôn nhắc hỏi bác sĩ khi da đang tổn thương.',
  },
  {
    id: 'viet-moi-ngay-lp',
    category: 'Landing & Sales Page',
    featured: true,
    industry: 'Giáo dục · Viết Mỗi Ngày',
    title: 'Landing page khóa học — Viết Mỗi Ngày',
    summary:
      'Khóa 4 tuần, 15 phút mỗi ngày để viết email tiếng Anh công việc. Có lộ trình 4 tuần, 30 khuôn mẫu và hoàn học phí 7 ngày.',
    body: `## Tiêu đề
Viết một email tiếng Anh không còn mất 40 phút

## Phụ đề
Khóa 4 tuần, mỗi ngày 15 phút, dành cho người đi làm cần viết email tiếng Anh nhưng cứ ngồi nhìn màn hình trống.

## Bạn có thấy mình trong đây?
• Viết xong một câu, xóa, viết lại.
• Dịch từng chữ từ tiếng Việt rồi lo nghe “lạ”.
• Gửi mail xong vẫn hồi hộp: người ta có hiểu ý mình không?

## Lộ trình 4 tuần
Tuần 1 · Mở đầu và kết thúc email gọn, lịch sự.
Tuần 2 · Hỏi, nhờ và nhắc việc mà không làm người nhận khó chịu.
Tuần 3 · Báo tin chậm trễ, xin lỗi và từ chối khéo.
Tuần 4 · Email dài hơn: tóm tắt, đề xuất, theo dõi.

## Bên trong khóa học
• 15 phút mỗi ngày, có bài tập ngắn và mẫu để bạn chỉnh theo hoàn cảnh của mình.
• 30 khuôn mẫu email cho những tình huống công việc hay gặp.
• Nhận xét cho bài tập của bạn theo hình thức đã nêu ở trang đăng ký.

## Cam kết
Học 7 ngày. Nếu thấy khóa không hợp, bạn nhận lại học phí, không cần giải thích dài.

[Đăng ký Viết Mỗi Ngày]

## Câu hỏi thường gặp
Mình học yếu tiếng Anh thì sao? Khóa dành cho người đã đọc hiểu email cơ bản nhưng viết còn chậm.
Mỗi ngày 15 phút có đủ không? Mục tiêu là hình thành thói quen viết đều, không phải học dồn.`,
    why: 'Nỗi đau cụ thể nhất của người học là “mất 40 phút cho một email”, nên mình đặt nó ở tiêu đề. Mình không hứa con số kết quả nào chưa đo, chỉ hứa quy trình rõ ràng và quyền hoàn tiền.',
  },
  {
    id: 'so-gon-sales',
    category: 'Landing & Sales Page',
    featured: true,
    industry: 'Kế toán hộ kinh doanh · Sổ Gọn',
    title: 'Sales page dịch vụ — Sổ Gọn',
    summary:
      'Ghi sổ sách hằng tháng cho cửa hàng nhỏ. Chụp hóa đơn gửi Zalo, nhận báo cáo 1 trang vào ngày 5.',
    body: `## Tiêu đề
Cuối tháng, bạn biết chính xác mình lời hay lỗ

## Phụ đề
Sổ Gọn ghi sổ sách hằng tháng cho cửa hàng nhỏ. Bạn chỉ cần chụp hóa đơn.

## Chuyện quen thuộc
Hóa đơn nằm trong ngăn kéo, tiền thu chi ghi vào cuốn sổ nhăn, đến lúc làm thuế mới ngồi gom lại. Bạn bán hàng giỏi, nhưng không ai dạy bạn làm sổ sách.

## Cách Sổ Gọn làm việc
1. Bạn chụp hóa đơn và gửi qua Zalo trong ngày.
2. Bên mình nhập liệu, đối chiếu và hỏi lại khi có chỗ chưa rõ.
3. Ngày 5 hằng tháng, bạn nhận báo cáo 1 trang: thu, chi, lãi lỗ và việc cần lưu ý.

## Báo cáo 1 trang gồm gì?
Tổng thu, tổng chi, các khoản chi lớn nhất, lãi lỗ tạm tính và nhắc việc thuế sắp đến hạn.

## Cam kết
Nếu báo cáo đến trễ 1 ngày so với hẹn, phí tháng đó giảm 10%.

[Hỏi giá dịch vụ Sổ Gọn]

## Câu hỏi thường gặp
Tôi bán lẻ nhỏ, có cần không? Nếu bạn đang ghi tay và muốn nhìn lãi lỗ rõ hơn, dịch vụ phù hợp.
Giá thế nào? Tùy số lượng chứng từ mỗi tháng, bạn nhắn để nhận báo giá.`,
    why: 'Chủ cửa hàng nhỏ muốn kết quả, không muốn thuật ngữ. Mình chọn câu “lời hay lỗ” làm tiêu đề và cụ thể hóa hành động của khách thành một việc: chụp hóa đơn gửi Zalo.',
  },
  {
    id: 'nha-moc-squeeze',
    category: 'Squeeze Page',
    featured: true,
    industry: 'Xây và sửa nhà · Nhà Mộc',
    title: 'Squeeze page báo giá — Nhà Mộc',
    summary:
      'Trang đổi email lấy bảng “12 câu hỏi nên hỏi nhà thầu trước khi ký hợp đồng xây nhà” để tránh đội chi phí.',
    body: `## Tiêu đề
12 câu hỏi nên hỏi nhà thầu trước khi ký hợp đồng xây nhà

## Phụ đề
Bảng kiểm miễn phí giúp bạn nhìn ra những khoản dễ phát sinh trước khi chúng thành hóa đơn.

## Bạn sẽ có
• Câu hỏi về vật liệu, tiến độ và bảo hành.
• Cách hỏi về hạng mục “phát sinh” cho rõ ràng.
• Chỗ để ghi lại câu trả lời của từng nhà thầu và so sánh.

## Nhận bảng câu hỏi
Tên của bạn: [        ]
Email của bạn: [        ]
[Gửi tôi bảng 12 câu hỏi]

Mình chỉ gửi bảng câu hỏi và vài email hữu ích về xây sửa nhà. Bạn hủy bất kỳ lúc nào.`,
    why: 'Squeeze page chỉ nên có một việc để làm. Mình bỏ hết menu và chỉ để một lời hứa, một ô email, một nút. Đây là bài mẫu giả định, không ghi số liệu tiết kiệm chưa kiểm chứng.',
  },
  {
    id: 'hoa-nang-ads',
    category: 'Quảng cáo Facebook',
    featured: true,
    industry: 'Hoa & quà · Hoa Nắng',
    title: 'Quảng cáo Facebook — Hoa Nắng (Ngày của Mẹ)',
    summary: 'Bộ 3 góc tiếp cận cho cùng một sản phẩm: mẹ nói “không cần”, người con ở xa, và cứu nguy giao trong 3 giờ.',
    body: `## D1 · Mẹ nói “không cần”
Nội dung chính: Mẹ nói “không cần quà đâu con”. Nhưng bình hoa trên bàn mẹ vẫn là thứ mẹ hay nhìn đầu tiên mỗi sáng. Gửi một bó hoa cho mẹ, kèm tấm thiệp con tự viết.
Tiêu đề: Mẹ nói không cần, nhưng mẹ vẫn vui
Mô tả: Hoa Nắng · Giao đến tận nhà
Nút: Đặt hoa

## D2 · Người con ở xa
Nội dung chính: Bạn ở xa nhà và không kịp về. Hoa Nắng giao bó hoa đến mẹ đúng ngày, kèm lời nhắn bạn viết.
Tiêu đề: Không về được, nhưng hoa về được
Mô tả: Chọn mẫu, viết lời nhắn, mình giao giúp
Nút: Gửi hoa cho mẹ

## D3 · Cứu nguy giao trong 3 giờ
Nội dung chính: Sáng nay mới nhớ ra? Chọn mẫu hoa còn sẵn trong khu vực giao nhanh, chúng mình giao trong 3 giờ.
Tiêu đề: Quên mất Ngày của Mẹ? Vẫn kịp
Mô tả: Giao nhanh trong khu vực hỗ trợ
Nút: Đặt ngay`,
    why: 'Một sản phẩm, ba lý do mua khác nhau. Chạy thử cả ba rồi giữ lại góc nào hiệu quả. Mình không đưa số liệu vì đây là bài mẫu, chưa chạy thật.',
  },
  {
    id: 'sang-nhe-blog',
    category: 'Blog & Website',
    featured: true,
    industry: 'Sức khỏe · Sáng Nhẹ',
    title: 'Bài blog — Sáng Nhẹ',
    summary:
      '“Ba động tác cho người ngồi nhiều, làm được ngay tại bàn”: xoay vai, nghiêng cổ, mở hông. Dẫn về thử thách 7 ngày, 10 phút trước khi mở laptop.',
    body: `## Ba động tác cho người ngồi nhiều, làm được ngay tại bàn

Ngồi liền vài tiếng, vai thường cuộn về phía trước, cổ đẩy ra và hông cứng lại. Bạn không cần đến phòng tập để bớt cảm giác đó. Ba động tác dưới đây làm được ngay tại bàn, mỗi động tác khoảng 30 giây.

## 1. Xoay vai
Ngồi thẳng, thả tay xuôi. Nhấc hai vai lên gần tai, đưa ra sau và hạ xuống thành một vòng tròn lớn. Làm 8 lần, rồi đổi chiều.

## 2. Nghiêng cổ
Thả lỏng vai. Nghiêng nhẹ đầu sang phải như muốn đưa tai gần vai, giữ 15 giây, đổi bên. Đừng dùng tay kéo mạnh.

## 3. Mở hông
Ngồi ở mép ghế, đặt mắt cá chân phải lên đầu gối trái, giữ lưng thẳng và nghiêng người về trước nhẹ nhàng. Giữ 20 giây, đổi bên.

Nếu bạn thấy đau nhói, hãy dừng lại. Nếu bạn đang có chấn thương hoặc bệnh lý, hãy hỏi bác sĩ hoặc chuyên gia vận động trước.

## Muốn đều đặn hơn?
Sáng Nhẹ có thử thách 7 ngày, mỗi ngày 10 phút trước khi mở laptop. [Tham gia thử thách 7 ngày]

Mô tả meta: Ba động tác đơn giản cho người ngồi nhiều, làm ngay tại bàn trong vài phút.`,
    why: 'Bài hữu ích trước, bán sau. Mình thêm lời nhắc dừng khi đau và hỏi chuyên gia, vì ngành sức khỏe không nên hứa quá. CTA chỉ xuất hiện sau khi người đọc đã nhận được giá trị.',
  },

  // ---- Bài mẫu bổ sung ----
  {
    id: 'vmn-launch3',
    category: 'Email',
    featured: false,
    industry: 'Giáo dục · Viết Mỗi Ngày',
    title: 'Chuỗi 3 email ra mắt khóa Viết Mỗi Ngày',
    summary: 'Ba email: mở đầu bằng nỗi đau, giới thiệu lộ trình, nhắc hạn đăng ký.',
    body: `## Email 1
Tiêu đề: Bạn đã mất bao lâu cho email tiếng Anh gần nhất?
Một email ngắn, bạn mất 40 phút. Có cách nào bớt như vậy không? Tuần sau, Viết Mỗi Ngày mở đăng ký.

## Email 2
Tiêu đề: Lộ trình 4 tuần, mỗi ngày 15 phút
Mô tả từng tuần và 30 khuôn mẫu, kèm cam kết hoàn học phí 7 ngày.

## Email 3
Tiêu đề: Đăng ký đóng vào tối nay
Nhắc hạn, trả lời 2 câu hỏi thường gặp, một nút duy nhất.`,
    why: 'Chuỗi ngắn, mỗi email chỉ một việc: gợi vấn đề, trình bày giải pháp, nhắc hạn.',
  },
  {
    id: 'hn-mothers-day',
    category: 'Email',
    featured: false,
    industry: 'Hoa & quà · Hoa Nắng',
    title: 'Chiến dịch 4 email Ngày của Mẹ — Hoa Nắng',
    summary: 'Bốn email: gợi ý quà, người con ở xa, hạn đặt hàng, giao nhanh phút chót.',
    body: `## Email 1 · Gợi ý quà cho mẹ
## Email 2 · Gửi hoa cho mẹ khi bạn ở xa
## Email 3 · Hạn đặt hàng giao đúng ngày
## Email 4 · Phút chót: giao trong 3 giờ

Mỗi email chỉ có một nút và một lời nhắn nhỏ về việc người nhận có thể viết lời gửi mẹ.`,
    why: 'Lịch gửi bám theo mốc thời gian của dịp lễ, từ cảm xúc đến thực tế hạn giao hàng.',
  },
  {
    id: 'sn-newsletter',
    category: 'Email',
    featured: false,
    industry: 'Sức khỏe · Sáng Nhẹ',
    title: 'Bản tin tuần & chuỗi 5 email thử thách 7 ngày — Sáng Nhẹ',
    summary: 'Một bản tin tuần mẫu và chuỗi email đồng hành người tham gia thử thách.',
    body: `## Bản tin tuần
Một động tác nhỏ, một mẹo ngồi đúng, một câu hỏi từ người đọc.

## Chuỗi 5 email thử thách 7 ngày
Email chào, ngày 1 và 2, giữa thử thách, hoàn thành và bước tiếp theo.`,
    why: 'Giọng gần gũi, nhắc người đọc dừng lại khi đau và không hứa kết quả cơ thể.',
  },
  {
    id: 'ld-product',
    category: 'Landing & Sales Page',
    featured: false,
    industry: 'Mỹ phẩm · Lúa Dịu',
    title: 'Trang sản phẩm kem dưỡng — Lúa Dịu',
    summary: 'Trang sản phẩm tập trung vào bảng thành phần minh bạch và cách dùng.',
    body: `## Tiêu đề
Kem dưỡng ít thành phần cho làn da hay bị phản ứng

## Gồm
Bảng thành phần đầy đủ, cách dùng, lưu ý thử trước và câu hỏi thường gặp.`,
    why: 'Ngành mỹ phẩm cần minh bạch: không hứa chữa trị, chỉ mô tả cách dùng và thành phần.',
  },
  {
    id: 'sg-sn-squeeze',
    category: 'Squeeze Page',
    featured: false,
    industry: 'Kế toán · Sức khỏe',
    title: 'Squeeze page — Sổ Gọn & Sáng Nhẹ',
    summary: 'Hai trang đăng ký: bảng kiểm thu chi cho cửa hàng nhỏ và bản hướng dẫn 3 động tác tại bàn.',
    body: `## Sổ Gọn
Bảng kiểm thu chi cuối tháng cho cửa hàng nhỏ.

## Sáng Nhẹ
Thẻ 3 động tác tại bàn làm việc.`,
    why: 'Mỗi trang một lời hứa nhỏ và một ô email.',
  },
  {
    id: 'ads-more',
    category: 'Quảng cáo Facebook',
    featured: false,
    industry: 'Nhiều ngành',
    title: 'Quảng cáo Facebook — Lúa Dịu / Viết Mỗi Ngày / Sổ Gọn / Sáng Nhẹ',
    summary: 'Mỗi thương hiệu 3 đến 5 bản quảng cáo cho các góc tiếp cận khác nhau.',
    body: `## Lúa Dịu
Góc: Đọc bảng thành phần trước khi mua.

## Viết Mỗi Ngày
Góc: 40 phút cho một email là quá lâu.

## Sổ Gọn
Góc: Cuối tháng biết mình lời hay lỗ.

## Sáng Nhẹ
Góc: 10 phút trước khi mở laptop.`,
    why: 'Mỗi bộ quảng cáo thử vài góc để chọn góc phù hợp nhất khi chạy thật.',
  },
  {
    id: 'blog-more',
    category: 'Blog & Website',
    featured: false,
    industry: 'Mỹ phẩm · Giáo dục',
    title: 'Blog: đọc bảng thành phần (Lúa Dịu) & 7 câu mở đầu email (Viết Mỗi Ngày)',
    summary: 'Hai bài blog hữu ích trước, bán sau.',
    body: `## Cách đọc bảng thành phần
Hướng dẫn nhìn 3 dòng đầu và các thành phần cần lưu ý nếu da hay phản ứng.

## 7 câu mở đầu email tiếng Anh
Bảy cách mở đầu, kèm ví dụ cho tình huống nhờ, nhắc, cảm ơn.`,
    why: 'Bài trả lời câu hỏi khách hay hỏi, rồi mới dẫn về sản phẩm.',
  },
  {
    id: 'web-copy',
    category: 'Blog & Website',
    featured: false,
    industry: 'Nhiều ngành',
    title: 'Trang chủ & trang giới thiệu website',
    summary: 'Viết Mỗi Ngày, Sổ Gọn, Lúa Dịu, Nhà Mộc, Hoa Nắng.',
    body: `Năm bộ chữ cho trang chủ và trang giới thiệu, mỗi bộ có tiêu đề, lợi ích chính, lý do tin và nút kêu gọi.`,
    why: 'Doanh nghiệp nhỏ cần website nói rõ họ là ai và giúp được gì trong vài giây.',
  },
]


