import re

with open("D:/Dino Nexus/deploy-antidetect/public/index.html", 'r', encoding='utf-8') as f:
    html = f.read()

# New FAQ EN
new_faq_en = '  faqLabel:"FAQ",faqTitle:"Questions you probably have.",\n'
new_faq_en += '  faqQ1:"Is this a cracked version?",faqA1:"No. Every activation uses a <strong>genuine Vektor T13 license key</strong>. You install via dino.exe — the real software, unmodified. No cracks. No patches. No tampering of any kind.",\n'
new_faq_en += '  faqQ2:"Are you an official Vektor T13 reseller?",faqA2:"No. We are <strong>not affiliated with Vektor T13 or Detect Expert</strong>. We are independent license holders who share our spare activation slots. Think of it like splitting a family phone plan — same service, shared cost.",\n'
new_faq_en += '  faqQ3:"Why is your price lower than the official website?",faqA3:"Vektor T13 sells licenses in <strong>2-PC bundles</strong>. If you only need 1 PC, you still pay for 2. We buy the full bundle and share the second slot with you. You pay for <strong>only 1 PC</strong> — that\'s the entire difference.",\n'
new_faq_en += '  faqQ4:"Is license sharing legal?",faqA4:"Yes. License sharing is a <strong>common and legal practice</strong>. You are using a genuine activation on your own hardware. The software is not modified. You install via our official installer.",\n'
new_faq_en += '  faqQ5:"What\'s the difference between Lifetime and Monthly?",faqA5:"<strong>Lifetime</strong> = pay once, use your slot permanently. <strong>Monthly</strong> = pay every month, cancel anytime. Same product. Same features. Same genuine activation. Lifetime saves you money long-term; monthly gives you flexibility.",\n'
new_faq_en += '  faqQ6:"Can Vektor T13 detect that I\'m using a shared key?",faqA6:"No. Licenses activate <strong>per machine</strong>, not per user. Your activation is indistinguishable from any other genuine activation. From Vektor T13\'s perspective, you are simply another licensed PC.",\n'
new_faq_en += '  faqQ7:"How does activation work? What do I actually receive?",faqA7:"After payment, you receive a <strong>genuine activation key</strong>. You install via our dino.exe installer, enter the key, and your PC is activated. Full guide at <a href=\'/guide\'>/guide</a>.",\n'
new_faq_en += '  faqQ8:"What does Lifetime Warranty cover?",faqA8:"If your activation <strong>ever fails or gets blocked</strong>, we replace it free of charge. We maintain spare license slots specifically for this. Covered as long as you remain our customer.",\n'
new_faq_en += '  faqQ9:"How do updates work?",faqA9:"Run <strong>dino.exe</strong> to get the latest version from our server. Your activation remains valid across all updates. No extra charges. No waiting for cracked versions.",\n'
new_faq_en += '  faqQ10:"Can I use it on Mac or Linux?",faqA10:"No. Vektor T13 is <strong>Windows 10/11 only</strong>. This is a limitation of the software itself — it relies on Windows-specific hardware virtualization.",\n'
new_faq_en += '  faqQ11:"Can I upgrade from one Type to another?",faqA11:"Yes. Contact us and we\'ll offer a <strong>discounted upgrade</strong> — you only pay the price difference between Types. No penalty, no restart.",\n'
new_faq_en += '  faqQ12:"What if I need more than 1 PC?",faqA12:"Each additional PC beyond the 2 included slots costs <strong>$150/month</strong> (paid to Vektor T13 directly). Contact us for multi-PC arrangements. We can accommodate teams.",\n'
new_faq_en += '  faqQ13:"Do you offer refunds?",faqA13:"Yes. <strong>7-day refund policy</strong> if the product does not work as described. Simple, no questions asked. We stand behind every activation.",\n'
new_faq_en += '  faqQ14:"What happens if you stop maintaining the license?",faqA14:"We <strong>actively maintain all licenses</strong>. If a migration is ever needed, we give you <strong>30 days notice</strong> and move you to a new slot at zero cost. Your access is never interrupted.",\n'
new_faq_en += '  faqQ15:"How do I contact support?",faqA15:"<strong>Telegram: <a href=\'https://t.me/dinotax\' target=\'_blank\'>@dinotax</a></strong>. We respond within hours. Real humans — no bots, no ticket systems, no waiting days for a reply.",\n'
new_faq_en += '  faqQ16:"I already have a Vektor T13 license. Can I share my extra slot with you?",faqA16:"<strong>Yes — and earn passive income from it.</strong> If you own a Vektor T13 license with an unused PC slot, contact <a href=\'https://t.me/dinotax\' target=\'_blank\'>@dinotax</a>. We\'ll match your spare slot with a customer. You earn <strong>30-50% of the monthly revenue</strong> — completely passive. You keep full ownership of your license. See our <a href=\'#earn\'>Earn With Us</a> section for details.",\n'
new_faq_en += '  faqQ17:"Can I resell my license through you if I stop using it?",faqA17:"Absolutely. If you no longer need your Vektor T13 license, <strong>we\'ll buy it from you</strong> or find a buyer. Contact <a href=\'https://t.me/dinotax\' target=\'_blank\'>@dinotax</a> with your license details. We assess the remaining value and make you an offer. You can also list it for ongoing revenue sharing.",\n'
new_faq_en += '  earnLabel:"Earn With Us",earnTitle:"Already own a Vektor T13 license?",earnDesc:"Have an unused PC slot? Turn it into passive income. We\'ll find a customer — you earn every month.",\n'
new_faq_en += '  earnHowTitle:"How It Works",earnHow1:"You own a Vektor T13 license with a spare PC slot",earnHow2:"We match your spare slot with a paying customer",earnHow3:"Customer pays → you get your share every month",earnHow4:"We handle all support, billing, and customer management",\n'
new_faq_en += '  earnWhyTitle:"What You Get",earnWhy1:"<strong>30-50% revenue share</strong> — earn $12-90/month per slot",earnWhy2:"<strong>Zero work</strong> — we do all the selling and support",earnWhy3:"<strong>You keep full ownership</strong> of your license at all times",earnWhy4:"<strong>Paid monthly</strong> via crypto (USDT, BTC) or bank transfer",\n'
new_faq_en += '  earnCta:"💬 Contact @dinotax to Start Earning",earnDisclaimer:"Only genuine Vektor T13 licenses accepted. We verify every license before listing. You control your license at all times.",\n'

# New FAQ VI  
new_faq_vi = '  faqLabel:"FAQ",faqTitle:"Những câu bạn có thể hỏi.",\n'
new_faq_vi += '  faqQ1:"Đây có phải bản crack không?",faqA1:"Không. Mọi kích hoạt đều dùng <strong>key Vektor T13 chính hãng</strong>. Bạn cài qua dino.exe — phần mềm thật, không chỉnh sửa. Không crack. Không patch. Không can thiệp dưới bất kỳ hình thức nào.",\n'
new_faq_vi += '  faqQ2:"Bạn có phải đại lý chính thức của Vektor T13?",faqA2:"Không. Chúng tôi <strong>không liên kết với Vektor T13 hay Detect Expert</strong>. Chúng tôi là chủ sở hữu license độc lập, chia sẻ slot kích hoạt dư. Giống như gói cước gia đình — cùng dịch vụ, chia sẻ chi phí.",\n'
new_faq_vi += '  faqQ3:"Tại sao giá của bạn rẻ hơn trang chủ?",faqA3:"Vektor T13 bán license theo <strong>gói 2 PC</strong>. Nếu bạn chỉ cần 1 PC, bạn vẫn phải trả tiền 2 PC. Chúng tôi mua gói đầy đủ và chia sẻ slot thứ hai với bạn. Bạn chỉ trả <strong>1 PC</strong> — đó là toàn bộ sự khác biệt.",\n'
new_faq_vi += '  faqQ4:"Chia sẻ license có hợp pháp không?",faqA4:"Có. Chia sẻ license là <strong>thông lệ phổ biến và hợp pháp</strong>. Bạn dùng kích hoạt chính hãng trên phần cứng của mình. Phần mềm không bị chỉnh sửa. Bạn cài qua trình cài chính thức của chúng tôi.",\n'
new_faq_vi += '  faqQ5:"Khác biệt giữa Vĩnh Viễn và Thuê Tháng?",faqA5:"<strong>Vĩnh viễn</strong> = trả một lần, dùng slot vĩnh viễn. <strong>Thuê tháng</strong> = trả hàng tháng, hủy bất kỳ lúc nào. Cùng sản phẩm. Cùng tính năng. Cùng kích hoạt chính hãng. Vĩnh viễn tiết kiệm dài hạn; thuê tháng linh hoạt.",\n'
new_faq_vi += '  faqQ6:"Vektor T13 có phát hiện tôi dùng key chia sẻ không?",faqA6:"Không. License kích hoạt <strong>theo máy</strong>, không theo người dùng. Kích hoạt của bạn không khác gì kích hoạt chính hãng nào khác. Từ góc nhìn của Vektor T13, bạn chỉ là một PC được cấp phép.",\n'
new_faq_vi += '  faqQ7:"Quy trình kích hoạt thế nào? Tôi nhận được gì?",faqA7:"Sau khi thanh toán, bạn nhận <strong>key kích hoạt chính hãng</strong>. Bạn cài qua trình cài dino.exe, nhập key, và PC được kích hoạt. Xem hướng dẫn đầy đủ tại <a href=\'/guide\'>/guide</a>.",\n'
new_faq_vi += '  faqQ8:"Bảo Hành Trọn Đời bao gồm những gì?",faqA8:"Nếu kích hoạt của bạn <strong>bị lỗi hoặc bị chặn</strong>, chúng tôi thay thế miễn phí. Chúng tôi duy trì slot dự phòng cho mục đích này. Bảo hành suốt thời gian bạn là khách hàng.",\n'
new_faq_vi += '  faqQ9:"Cập nhật phần mềm thế nào?",faqA9:"Chạy <strong>dino.exe</strong> để lấy bản mới nhất từ máy chủ của chúng tôi. Kích hoạt của bạn vẫn hợp lệ qua mọi bản cập nhật. Không phụ phí. Không phải chờ bản crack.",\n'
new_faq_vi += '  faqQ10:"Dùng được trên Mac hoặc Linux không?",faqA10:"Không. Vektor T13 chỉ hỗ trợ <strong>Windows 10/11</strong>. Đây là giới hạn của phần mềm — nó dựa trên ảo hóa phần cứng đặc thù của Windows.",\n'
new_faq_vi += '  faqQ11:"Nâng cấp từ Type này lên Type khác được không?",faqA11:"Được. Liên hệ chúng tôi để nhận <strong>ưu đãi nâng cấp</strong> — bạn chỉ trả phần chênh lệch giữa các Type. Không phạt, không cần làm lại từ đầu.",\n'
new_faq_vi += '  faqQ12:"Cần nhiều hơn 1 PC thì sao?",faqA12:"Mỗi PC thêm ngoài 2 slot gốc tốn <strong>$150/tháng</strong> (trả trực tiếp cho Vektor T13). Liên hệ chúng tôi để sắp xếp nhiều PC. Chúng tôi hỗ trợ cả team.",\n'
new_faq_vi += '  faqQ13:"Có hoàn tiền không?",faqA13:"Có. <strong>Chính sách hoàn tiền 7 ngày</strong> nếu sản phẩm không hoạt động như mô tả. Đơn giản, không hỏi nhiều. Chúng tôi đứng sau mọi kích hoạt.",\n'
new_faq_vi += '  faqQ14:"Nếu bạn ngừng duy trì license thì sao?",faqA14:"Chúng tôi <strong>duy trì tất cả license một cách chủ động</strong>. Nếu cần chuyển đổi, chúng tôi báo trước <strong>30 ngày</strong> và chuyển bạn sang slot mới miễn phí. Truy cập của bạn không bao giờ bị gián đoạn.",\n'
new_faq_vi += '  faqQ15:"Liên hệ hỗ trợ thế nào?",faqA15:"<strong>Telegram: <a href=\'https://t.me/dinotax\' target=\'_blank\'>@dinotax</a></strong>. Phản hồi trong vài giờ. Người thật — không bot, không ticket, không phải chờ hàng ngày.",\n'
new_faq_vi += '  faqQ16:"Tôi đang có license Vektor T13. Có thể chia sẻ slot dư với các bạn không?",faqA16:"<strong>Có — và kiếm thu nhập thụ động từ đó.</strong> Nếu bạn có license Vektor T13 với slot PC chưa dùng, liên hệ <a href=\'https://t.me/dinotax\' target=\'_blank\'>@dinotax</a>. Chúng tôi sẽ ghép slot dư của bạn với khách hàng. Bạn nhận <strong>30-50% doanh thu hàng tháng</strong> — hoàn toàn thụ động. Bạn giữ toàn quyền sở hữu license. Xem mục <a href=\'#earn\'>Kiếm Tiền Cùng Chúng Tôi</a>.",\n'
new_faq_vi += '  faqQ17:"Tôi có thể bán lại license qua các bạn nếu không dùng nữa không?",faqA17:"Chắc chắn được. Nếu bạn không còn cần license Vektor T13, <strong>chúng tôi sẽ mua lại</strong> hoặc tìm người mua. Liên hệ <a href=\'https://t.me/dinotax\' target=\'_blank\'>@dinotax</a> với thông tin license. Chúng tôi định giá và gửi đề nghị. Bạn cũng có thể niêm yết để chia sẻ doanh thu liên tục.",\n'
new_faq_vi += '  earnLabel:"Kiếm Tiền Cùng Chúng Tôi",earnTitle:"Đang có license Vektor T13?",earnDesc:"Có slot PC chưa dùng? Biến nó thành thu nhập thụ động. Chúng tôi tìm khách — bạn nhận tiền mỗi tháng.",\n'
new_faq_vi += '  earnHowTitle:"Cách Hoạt Động",earnHow1:"Bạn sở hữu license Vektor T13 với slot PC còn trống",earnHow2:"Chúng tôi ghép slot trống của bạn với khách hàng",earnHow3:"Khách trả tiền → bạn nhận phần của mình hàng tháng",earnHow4:"Chúng tôi lo toàn bộ hỗ trợ, thanh toán, quản lý khách",\n'
new_faq_vi += '  earnWhyTitle:"Bạn Nhận Được Gì",earnWhy1:"<strong>30-50% chia sẻ doanh thu</strong> — kiếm $12-90/tháng mỗi slot",earnWhy2:"<strong>Không cần làm gì</strong> — chúng tôi lo hết việc bán và hỗ trợ",earnWhy3:"<strong>Bạn giữ toàn quyền sở hữu</strong> license của mình",earnWhy4:"<strong>Thanh toán hàng tháng</strong> qua crypto (USDT, BTC) hoặc chuyển khoản",\n'
new_faq_vi += '  earnCta:"💬 Liên Hệ @dinotax để Bắt Đầu Kiếm Tiền",earnDisclaimer:"Chỉ nhận license Vektor T13 chính hãng. Chúng tôi xác minh mọi license trước khi niêm yết. Bạn kiểm soát license của mình mọi lúc.",\n'

# Replace EN block
en_start = '  faqLabel:"FAQ",faqTitle:"Questions you probably have.",'
en_end = '  modalPresets:"Service Presets"'
idx1 = html.find(en_start)
idx2 = html.find(en_end, idx1)
html = html[:idx1] + new_faq_en + '  modalPresets:"Service Presets",searchPresets:"Search services..."' + html[idx2 + len(en_end):]

# Replace VI block
vi_start = '  faqLabel:"FAQ",faqTitle:"Những câu bạn có thể hỏi.",'
vi_end = '  modalPresets:"Danh Sách Presets"'
idx3 = html.find(vi_start)
idx4 = html.find(vi_end, idx3)
html = html[:idx3] + new_faq_vi + '  modalPresets:"Danh Sách Presets",searchPresets:"Tìm kiếm dịch vụ..."' + html[idx4 + len(vi_end):]

with open("D:/Dino Nexus/deploy-antidetect/public/index.html", 'w', encoding='utf-8') as f:
    f.write(html)

# Verify
faq_q = len(re.findall(r'faqQ\d+', html))
faq_a = len(re.findall(r'faqA\d+', html))
earn = len(re.findall(r'earnLabel', html))
print(f"FAQ Q: {faq_q}, FAQ A: {faq_a}, Earn: {earn}")
print(f"File size: {len(html)} chars")
