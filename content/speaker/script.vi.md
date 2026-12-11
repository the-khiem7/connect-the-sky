# Script nói - VPC Peering & Transit Gateway: Connecting the Sky

Văn nói tiếng Việt cho hai người, đi theo từng slide và từng click của deck. Nguồn kỹ thuật là `content/speaker/script.en.md`; bản này thêm ví dụ đời thường và lời chuyển giữa hai người. File nằm ngoài git.

| Người nói | Phần | Slide | Thời lượng ước tính |
|---|---|---|---|
| Lực | Mở đầu, VPC cơ bản, VPC Peering, giới hạn của Peering | 1 - 24 | khoảng 28 phút |
| Khiêm | Transit Gateway, hybrid, mạng của ngân hàng, cách chọn, kết | 25 - 39 | khoảng 18 phút |

Cách đọc: mỗi slide mở ra ở bước đầu, không cần click. Mỗi dòng "Click" là một lần bấm mũi tên phải; lần bấm sau bước cuối sẽ sang slide kế. Câu in nghiêng trong ngoặc là ghi chú cho người nói, không đọc lên. Thuật ngữ AWS giữ nguyên tiếng Anh như trên console.

---

# Phần của Lực - slide 1 đến 24

## Slide 1 - VPC Peering & Transit Gateway: Connecting the Sky

Lực. Khoảng 45 giây. Một bước.

- **Vào slide:** Chào mọi người! Mình là Lực, còn đây là Khiêm. Hôm nay tụi mình nói về một chuyện nghe thì to tát nhưng thật ra rất đời thường: làm sao để các network trên AWS "nói chuyện" được với nhau, mà không phải la to giữa chợ là internet. Hai công cụ chính là VPC Peering và Transit Gateway. Mình sẽ dẫn các bạn đi từ nền tảng VPC tới VPC Peering, rồi Khiêm sẽ đưa các bạn lên Transit Gateway. Cuối buổi, nhìn một sơ đồ nhiều VPC, các bạn sẽ chọn được cái nào và giải thích được vì sao.

## Slide 2 - In your labs, everything lives in one account and one VPC

Lực. Khoảng 1 phút. Ba bước: vào slide, rồi 2 click.

- **Vào slide:** Bắt đầu từ chỗ quen thuộc nhất: bài lab của các bạn. Mở một AWS account, tạo một VPC, rồi bỏ hết mọi thứ vào đó.
- **Click 1:** App và database ở chung một VPC, gọi nhau thoải mái. Giống như hồi ở trọ chung một phòng: muốn mượn cái sạc thì quay qua hỏi là xong, không cần gõ cửa ai.
- **Click 2:** Đi học thì vậy là hoàn toàn bình thường. Nhưng ra công ty, nhất là một ngân hàng, thì không ai sống chung một phòng như vậy. Mình xem một ngân hàng nhé.

## Slide 3 - A bank gives every team its own AWS account

Lực. Khoảng 1 phút 30 giây. Bốn bước: vào slide, rồi 3 click.

- **Vào slide:** Đây là SkyBank, một ngân hàng giả định mà tụi mình sẽ theo suốt buổi. Đội kỹ thuật chia thành nhiều team: Mobile App, Payments, Fraud, Lending, Data. Mỗi team lo một mảng, và mỗi team có một AWS account riêng - một không gian riêng, hóa đơn riêng, quyền riêng.
- **Click 1:** Mỗi team có pipeline riêng, deploy theo nhịp riêng. Giống như một tòa nhà văn phòng: mỗi công ty thuê một tầng, có thẻ từ riêng, tiền điện riêng. Tầng 5 bị chập điện thì tầng 7 vẫn làm việc bình thường. Người ta gọi đó là blast radius nhỏ - sự cố ở đâu nằm gọn ở đó.
- **Click 2:** Còn nếu tất cả dùng chung một account? Như năm gia đình ở chung một căn nhà, chung một tủ lạnh: ai lấy đồ của ai, ai làm hỏng cái gì, không ai biết. Hai team deploy cùng lúc, sửa cùng một resource, và cãi nhau.
- **Click 3:** Nên mỗi team một account, một VPC. Nhưng các team vẫn phải làm việc với nhau, vẫn phải gọi nhau. Câu hỏi của hôm nay: network của họ nói chuyện với nhau bằng cách nào?

## Slide 4 - Your app already lives in a private network: a VPC

Lực. Khoảng 1 phút 30 giây. Năm bước: vào slide, rồi 4 click.

- **Vào slide:** Trước khi nối, mình ôn nhanh những mảnh các bạn đã dùng. Đây là AWS Cloud, bên trong là một Region - hôm nay mình lấy Singapore, gần mình nhất.
- **Click 1:** Trong Region có một VPC, Virtual Private Cloud. Hãy hình dung nó là một khu chung cư có tường rào và cổng riêng. Khu này có một dải địa chỉ, ở đây là 10.0.0.0/16 - giống như dải số nhà của cả khu. Dải đó gọi là CIDR block.
- **Click 2:** Khu chung cư chia thành nhiều block nhà, đó là subnet. Mỗi subnet nằm trong một Availability Zone, một cụm data center riêng biệt - như hai block nhà xây ở hai mảnh đất khác nhau, block này mất điện thì block kia vẫn sáng.
- **Click 3:** Và app của bạn, một EC2 instance hay một container, là một căn hộ trong block đó. Lần nào bạn deploy, nó cũng dọn vào một khu như thế này, kể cả khi người khác xây khu đó cho bạn.
- **Click 4:** Giờ mình zoom vào cái nhãn 10.0.0.0/16. Cái "/16" nghĩa là gì?

## Slide 5 - The slash number says how many addresses you get

Lực. Khoảng 1 phút 30 giây. Bốn bước: vào slide, rồi 3 click.

- **Vào slide:** Một địa chỉ IPv4 gồm bốn con số, gọi là octet: 10, 0, 0, 0.
- **Click 1:** Mỗi octet là 8 bit, cả địa chỉ là 32 bit. Số sau dấu gạch chéo cho biết bao nhiêu bit đầu bị khóa cứng. Giống số điện thoại: đầu số 090 là cố định của nhà mạng, các số phía sau mới là phần tự do để cấp cho từng thuê bao. /16 khóa 16 bit đầu, còn 16 bit tự do: hai mũ mười sáu, 65.536 địa chỉ.
- **Click 2:** Khóa càng nhiều thì phần tự do càng ít: /20 còn 4.096, /24 còn 256, /28 chỉ còn 16. VPC được phép từ /16 tới /28.
- **Click 3:** Một chi tiết hay quên: AWS giữ lại 5 địa chỉ trong mỗi subnet để dùng riêng - như chung cư giữ vài căn cho ban quản lý và phòng kỹ thuật. Subnet /24 còn 251 địa chỉ dùng được, không phải 256. Nhớ chuyện dải địa chỉ này nhé, lát nữa nó quay lại "cắn" mình đó.

## Slide 6 - The route table decides where packets leave a subnet

Lực. Khoảng 1 phút 30 giây. Bốn bước: vào slide, rồi 3 click.

- **Vào slide:** Quay lại khu chung cư. Một packet ra khỏi căn hộ thì ai chỉ đường cho nó?
- **Click 1:** Route table - tấm biển chỉ đường ở đầu hẻm. Dòng đầu: 10.0.0.0/16 đi local, nghĩa là địa chỉ trong khu thì cứ đi trong khu.
- **Click 2:** Dòng thứ hai là 0.0.0.0/0. Không bit nào bị khóa, nên nó khớp với mọi địa chỉ - giống tấm biển "Các hướng khác" ở vòng xoay. Cái gì không khớp chỗ khác thì đi ra internet gateway, cổng ra internet.
- **Click 3:** Khi hai dòng cùng khớp, dòng cụ thể hơn thắng. Giống anh shipper: một đơn ghi "Quận 1", một đơn ghi "123 Lê Lợi, Quận 1" - anh ấy đi theo cái chi tiết hơn. Nên traffic tới 10.0.0.0/16 vẫn ở local, dù 0.0.0.0/0 cũng khớp.

## Slide 7 - VPCs in two accounts cannot talk by default

Lực. Khoảng 1 phút. Ba bước: vào slide, rồi 2 click.

- **Vào slide:** Giờ là hai team của SkyBank: Mobile App với 10.0.0.0/16 bên trái, Payments với 10.1.0.0/16 bên phải. Hai account, hai khu chung cư.
- **Click 1:** App gửi một packet sang Payments, và nó dừng ngay ở hàng rào. Mặc định, mỗi VPC là một hòn đảo - hai khu chung cư cạnh nhau nhưng không có lối đi nào nối hai bên.
- **Click 2:** Nhìn hai route table: mỗi bên chỉ biết đường trong khu của mình. Không có biển nào chỉ sang khu bên kia. Phải xây gì đó để nối.

## Slide 8 - A VPC is private and isolated by default

Lực. Khoảng 30 giây. Một bước.

- **Vào slide:** Chốt lại phần cơ bản bằng ba ý. VPC là network riêng, có dải địa chỉ - khu chung cư có dải số nhà. Route table là biển chỉ đường. Và cô lập là mặc định: hai khu không qua lại được cho tới khi mình nối chúng.

## Slide 9 - The mobile app must call Payments to move money

Lực. Khoảng 30 giây. Ba bước: vào slide, rồi 2 click.

- **Vào slide:** Phần hai, và đây là lúc tiền bắt đầu chạy. Một khách hàng mở app SkyBank, bấm Chuyển tiền.
- **Click 1:** Cái bấm đó nghĩa là account Mobile App phải gọi API của Payments, ở một account khác. Lời gọi đó đi đường nào?
- **Click 2:** Có hai đường. Ra internet công cộng rồi vòng vào, hoặc một đường thẳng, riêng tư giữa hai VPC. Mình xem đường riêng trước.

## Slide 10 - A VPC peering joins two VPCs like one network

Lực. Khoảng 1 phút 30 giây. Ba bước: vào slide, rồi 2 click.

- **Vào slide:** Lại là hai VPC, mỗi app có private IP của nó.
- **Click 1:** VPC peering connection là một cây cầu riêng nối hai VPC. Giống cây cầu đi bộ nối hai tòa nhà ở tầng cao: người bên này sang bên kia mà không cần xuống đường, không lẫn vào dòng xe ngoài phố. Hai VPC nói chuyện như thể là một network, bằng private IP.
- **Click 2:** Packet giờ đi được cả hai chiều. Bốn điều cần nhớ: dùng private IP; nối được trong một account hoặc giữa hai account; trong một Region hoặc giữa hai Region; và traffic chạy trên backbone của AWS, không bao giờ ra internet công cộng.

## Slide 11 - Going over the internet works, but exposes Payments

Lực. Khoảng 1 phút 30 giây. Ba bước: vào slide, rồi 2 click.

- **Vào slide:** Có bạn sẽ hỏi: đi internet cho nhanh, sao phải xây cầu? Đi được thật. Nhưng mỗi VPC cần internet gateway, API của Payments cần public IP, và security group của nó phải mở ra internet.
- **Click 1:** Và đó là vấn đề. Giống như két sắt của ngân hàng mà đặt ngay mặt tiền, cửa mở ra đường: không chỉ app của mình gõ được, ai đi ngang cũng gõ được. Lại còn tốn tiền: ở Singapore, 0,005 đô mỗi public IPv4 mỗi giờ, cộng 0,01 đô mỗi gigabyte mỗi chiều.
- **Click 2:** Với peering, lời gọi giữ private IP, không cần gateway, không đụng tới internet. Như chuyển tiền giữa hai chi nhánh bằng hành lang nội bộ thay vì mang ra ngoài đường. Nhưng cây cầu này, về mặt vật lý, là cái gì?

## Slide 12 - The bridge is not a cable: it lives in AWS hardware

Lực. Khoảng 1 phút. Năm bước: vào slide, rồi 4 click.

- **Vào slide:** Không có sợi cáp nào nối riêng hai VPC của bạn đâu. Mình đi xem tận nơi. Đây là một data center của AWS.
- **Click 1:** Nhấc mái lên: cả một hội trường toàn những dãy rack.
- **Click 2:** Mình hạ xuống đầu một dãy.
- **Click 3:** Bay dọc theo dãy và dừng ở một rack.
- **Click 4:** Một server trượt ra. Cái peering của bạn chính là phần mềm chạy trên những server như thế này. Mở nắp ra xem.

## Slide 13 - VPC networking runs on a Nitro card, not your CPU

Lực. Khoảng 1 phút 30 giây. Bốn bước: vào slide, rồi 3 click.

- **Vào slide:** Server đã mở nắp. AWS xây server trên Nitro System.
- **Click 1:** Có ba loại linh kiện đáng chú ý. CPU và RAM của host - đó là phần bạn thuê, instance của bạn. Các Nitro card. Và Nitro security chip. Bên trên là một lớp Nitro hypervisor rất mỏng.
- **Click 2:** Zoom vào con này: Nitro Card for VPC. Phần thật sự chuyển packet - data plane của VPC - chạy ở đây, trên card, không phải trên CPU của bạn. Giống một nhà hàng có đội giữ xe và giao hàng riêng: đầu bếp chỉ việc nấu. Routing, security group, peering đều do card lo, không ăn CPU của app.
- **Click 3:** Thứ instance của bạn nhìn thấy là một network interface tên ENA, Elastic Network Adapter. Đằng sau nó, chính card này làm việc.

## Slide 14 - The Nitro card encrypts traffic between peered VPCs, but not through a transit gateway

Lực. Khoảng 1 phút. Ba bước: vào slide, rồi 2 click.

- **Vào slide:** Card còn làm thêm một việc. Trên các loại instance được hỗ trợ, traffic giữa hai instance trong cùng VPC được mã hóa tự động bằng AES-256-GCM, không mất hiệu năng - như thư được niêm phong sẵn ngay từ lúc gửi.
- **Click 1:** Giữa hai VPC đã peering cũng vậy: card niêm phong luôn khi qua cầu.
- **Click 2:** Nhưng nếu traffic đi qua transit gateway, hoặc load balancer, thì card không mã hóa. Nhớ điểm này, lát nữa Khiêm so sánh sẽ cần tới.

## Slide 15 - Peering works only once both sides add a route

Lực. Khoảng 1 phút 30 giây. Bốn bước: vào slide, rồi 3 click.

- **Vào slide:** Quay lại cây cầu. Xây cầu thôi chưa đủ: packet ở đây vẫn kẹt.
- **Click 1:** Đầu tiên, account Mobile App gửi yêu cầu peering, account Payments chấp nhận. Như kết bạn Zalo: một bên gửi lời mời, bên kia phải bấm đồng ý. Đường nối chuyển sang nét liền.
- **Click 2:** Rồi Mobile App thêm route: 10.1.0.0/16 đi qua peering, pcx-1a2b. Packet sang được, nhưng câu trả lời không về được - vì bên kia chưa có biển chỉ đường quay lại.
- **Click 3:** Payments thêm route chiều về: 10.0.0.0/16 đi qua cùng peering. Giờ đi và về đều được. Biển chỉ đường phải dựng ở cả hai đầu cầu, lần nào cũng vậy.

## Slide 16 - A route opens the road; the security group decides

Lực. Khoảng 1 phút 30 giây. Bốn bước: vào slide, rồi 3 click.

- **Vào slide:** Vậy là xong chưa? Chưa. Quanh API và database của Payments có một security group, cái khung đỏ nét đứt. Hãy nghĩ nó là anh bảo vệ ở sảnh từng tòa nhà.
- **Click 1:** Security group là stateful, chỉ có rule cho phép, và mặc định không cho ai vào. Stateful nghĩa là khách đã được cho vào thì đi ra không bị hỏi lại. Payments viết một rule: cho phép port 443 từ security group của app - như dặn bảo vệ "nhân viên công ty Mobile App thì cho lên". Vì app ở account khác, nên ghi số account trước, rồi tới ID của group. Cách này chạy qua peering trong cùng Region.
- **Click 2:** Lời gọi API trên port 443 đi qua.
- **Click 3:** Nhưng một job báo cáo từ cùng VPC đó gõ port 5432, vào thẳng database. Bị chặn. Cầu có, đường có, nhưng tên không có trong danh sách thì bảo vệ vẫn không cho lên. Route mở đường; security group quyết định ai được vào.

## Slide 17 - Overlapping address ranges make peering impossible

Lực. Khoảng 1 phút. Ba bước: vào slide, rồi 2 click.

- **Vào slide:** Một team mới vào: Lending. Lúc tạo VPC, họ chọn 10.1.0.0/16 - trùng y dải của Payments.
- **Click 1:** Thử peering với Payments: bị từ chối. Giống hai căn nhà cùng ghi số 15 trên cùng một con đường: shipper cầm đơn tới 10.1.0.5 thì biết giao nhà nào? Dải địa chỉ chồng nhau thì không peering được.
- **Click 2:** Lending dựng lại trên 10.3.0.0/16, và cầu nối thành công. Bài học: chia dải địa chỉ cho mọi team trước khi ai đó bắt đầu xây. Nhớ slide 5 không? Đây là chỗ nó "cắn".

## Slide 18 - A peering takes three steps: request, accept, route

Lực. Khoảng 1 phút 30 giây. Ba bước: vào slide, rồi 2 click. *(Thiếu giờ thì lướt nhanh, nói một câu cho cả slide.)*

- **Vào slide:** Trên console nó trông thế này. Trong account Mobile App: VPC, Peering connections, Create. Chọn VPC của mình, nhập account ID bên kia, chọn VPC bên kia, bấm Create.
- **Click 1:** Bên account Payments, yêu cầu hiện lên ở trạng thái pending - như lời mời kết bạn đang chờ. Ai đó bên Payments bấm Accept. Không ai bấm thì không có gì xảy ra.
- **Click 2:** Cuối cùng là route ở cả hai phía, như vừa thấy. Request, accept, route - gửi lời mời, đồng ý, lưu đường đi. Ba bước.

## Slide 19 - Peering: a private bridge with routes on both sides

Lực. Khoảng 30 giây. Một bước.

- **Vào slide:** Bốn điều nhớ về peering. Là cây cầu riêng, không qua internet. Chạy trên Nitro card. Cần biển chỉ đường ở cả hai đầu và bảo vệ cho phép ở cửa. Và dải địa chỉ không được trùng. Tới đây peering nghe có vẻ hoàn hảo. Giờ mình xem nó dừng ở đâu.

## Slide 20 - Peering is not transitive: the app cannot reach Fraud

Lực. Khoảng 1 phút 30 giây. Năm bước: vào slide, rồi 4 click.

- **Vào slide:** Một câu đố nhỏ. Mobile App peering với Payments. Payments peering với Fraud. Hỏi: app có tới được Fraud không? Ai nghĩ là có thì giơ tay giúp mình.
- **Click 1:** App tới Payments, được. Payments tới Fraud, được.
- **Click 2:** Giờ app gửi sang Fraud, đi qua Payments - và packet dừng ở Payments.
- **Click 3:** Nhìn kỹ chỗ nó dừng. Một peering chỉ chở traffic giữa đúng hai VPC của nó. Giống Zalo: bạn kết bạn với Nam, Nam kết bạn với Hoa, nhưng không có nghĩa là bạn nhắn được cho Hoa qua tài khoản của Nam. Peering không có tính bắc cầu, tiếng Anh gọi là not transitive.
- **Click 4:** Muốn app tới Fraud thì phải có một peering riêng - đường nét đứt này. Giữ ý này trong đầu, vì con số sẽ tăng rất nhanh.

## Slide 21 - A peer cannot borrow your NAT, VPN or Direct Connect

Lực. Khoảng 1 phút. Bốn bước: vào slide, rồi 3 click.

- **Vào slide:** Giới hạn thứ hai. Payments có NAT gateway, internet gateway, và một đường VPN về core banking ở data center riêng của ngân hàng. Mobile App đang peering với Payments.
- **Click 1:** App thử ra internet bằng NAT gateway của Payments. Bị chặn.
- **Click 2:** Thử tới core banking qua VPN của Payments. Cũng bị chặn.
- **Click 3:** Quy tắc này gọi là no edge-to-edge routing. Giống nhà hàng xóm có cổng sau ra thẳng chợ: mình qua chơi bằng cầu nối thì được, nhưng không được đi xuyên nhà họ để ra cổng sau. Không mượn NAT, không mượn internet gateway, không mượn VPN hay Direct Connect. VPC nào cũng phải tự có đường ra của mình.

## Slide 22 - Each new team VPC needs a peering to every other

Lực. Khoảng 1 phút 30 giây. Ba bước: vào slide, rồi 2 click.

- **Vào slide:** Giới hạn thứ ba, và đau nhất. SkyBank lớn lên. Bốn VPC, muốn ai cũng tới được ai, cần sáu peering.
- **Click 1:** Mười VPC: bốn mươi lăm peering.
- **Click 2:** Hai mươi VPC: một trăm chín mươi. Công thức là n nhân n trừ một, chia hai - đúng bài toán bắt tay hồi cấp hai: phòng có n người, mỗi cặp bắt tay một lần thì có bao nhiêu cái bắt tay. Và mỗi cái "bắt tay" này cần thêm route bằng tay ở cả hai phía. Người ta gọi là full mesh, và không ai muốn vận hành nó.

## Slide 23 - AWS calls multi-VPC peering an anti-pattern

Lực. Khoảng 45 giây. Hai bước: vào slide, rồi 1 click.

- **Vào slide:** Chính AWS cũng nói vậy. Well-Architected Framework, mục REL02-BP04, xếp việc dùng VPC peering để nối hơn hai VPC vào danh sách anti-pattern - kiểu thiết kế nên tránh.
- **Click 1:** Còn có giới hạn cứng: mặc định 50 peering mỗi VPC, xin tăng tối đa 125. AWS Security Reference Architecture chỉ cho dùng peering khi dưới mười VPC và cả hai phía đều được kiểm soát. Và ngân hàng thật thì gần như không dùng peering: peering là cầu thẳng, nên traffic của nó không đi qua trạm kiểm soát trung tâm mà ngân hàng muốn đặt trên mọi luồng. Giữ ý cuối này nhé, phần của Khiêm sẽ trả lời nó.

## Slide 24 - Peering: not transitive, no shared way out

Lực. Khoảng 1 phút, gồm lời chuyển cho Khiêm. Một bước.

- **Vào slide:** Gói lại giới hạn của peering trong ba ô. Không bắc cầu: app không tới được Fraud qua Payments. Không dùng chung đường ra: không mượn được NAT, VPN hay Direct Connect. Và mesh tăng theo n nhân n trừ một chia hai.
- **Chuyển lời cho Khiêm (vẫn ở slide 24):** Nói gọn lại: peering giống như mỗi cặp nhà tự xây một cây cầu riêng. Hai, ba nhà thì đẹp, rẻ, nhanh. Nhưng khi cả khu phố có hai mươi nhà, mình sẽ có một trăm chín mươi cây cầu, và vẫn không có một cổng chung nào để ra ngoài hay để kiểm soát ai đi qua. Vậy có cách nào để mọi nhà chỉ cần xây một cây cầu thôi không? Phần đó mình xin nhường lại cho Khiêm.

---

# Phần của Khiêm - slide 25 đến 39

## Slide 25 - The network team builds one hub and shares it with every team

Khiêm. Khoảng 1 phút 30 giây, gồm lời nhận phần. Bốn bước: vào slide, rồi 3 click.

- **Nhận lời (trước khi nói về slide):** Cảm ơn Lực. Lực vừa để lại cho mình một câu hỏi: hai mươi nhà, một trăm chín mươi cây cầu. Các bạn thử nghĩ tới chuyện đi máy bay. Nếu hãng bay nào cũng mở đường bay thẳng giữa mọi cặp thành phố thì số đường bay sẽ nổ tung, đúng công thức n nhân n trừ một chia hai Lực vừa nói. Nên ngoài đời người ta làm sân bay trung chuyển: mỗi thành phố chỉ cần một đường bay tới hub, rồi từ hub đi đâu cũng được. Hay gần hơn nữa: thay vì gọi điện riêng cho từng người trong nhóm, mình lập một group chat. Trên AWS, cái hub đó là Transit Gateway.
- **Vào slide:** Quay lại SkyBank. Ngân hàng lập thêm một team: Network team, với một Network account riêng. Trong đó họ dựng một hub: AWS Transit Gateway.
- **Click 1:** Họ chia sẻ hub cho cả tổ chức SkyBank qua AWS Resource Access Manager, gọi tắt RAM. Giống như tạo group chat xong thì gửi link mời cho cả công ty: account của team nào cũng thấy hub.
- **Click 2:** Mỗi team tạo một Transit Gateway attachment cho VPC của mình, ngay trong account của mình - là cái icon trên mỗi đường. Attachment đơn giản là sợi dây nối một VPC vào hub, như mỗi thành phố có một đường bay tới sân bay trung chuyển.
- **Click 3:** Và Network team duyệt từng attachment, đưa vào một route table của hub. Chỉ chủ của hub mới quyết định đường đi. Các team tự cắm vào; Network team điều phối traffic - như admin của group quyết định ai được nói chuyện với ai.

## Slide 26 - Transit Gateway: one hub, one attachment per VPC

Khiêm. Khoảng 1 phút 30 giây. Ba bước: vào slide, rồi 2 click.

- **Vào slide:** Nhớ cái mesh mười VPC của Lực không? Bốn mươi lăm cây cầu.
- **Click 1:** Đặt một Transit Gateway ở giữa, bốn mươi lăm đường co lại thành mười nan hoa - như nan xe đạp chụm vào trục. Mỗi VPC một attachment. Thêm team thứ mười một: thêm đúng một attachment, không phải xây thêm mười cây cầu.
- **Click 2:** Và nó mở rộng được rất xa: tới năm nghìn attachment mỗi Region.

## Slide 27 - Transit Gateway routes the app to Fraud via the hub

Khiêm. Khoảng 1 phút. Ba bước: vào slide, rồi 2 click.

- **Vào slide:** Lại câu đố của Lực: Mobile App, Payments và Fraud, giờ mỗi cái gắn vào hub.
- **Click 1:** App gửi sang Fraud. Packet đi vào hub, rồi ra Fraud. Như bay từ Đà Nẵng ra Hà Nội qua hub Tân Sơn Nhất: không có đường bay thẳng vẫn tới nơi. Đó là transitive routing - đúng thứ peering không làm được.
- **Click 2:** Và mọi route nằm ở một chỗ: route table của hub. Muốn đổi đường thì sửa một lần ở đó, không phải đi sửa từng VPC.

## Slide 28 - Route tables keep dev and prod apart on one hub

Khiêm. Khoảng 1 phút 30 giây. Bốn bước: vào slide, rồi 3 click.

- **Vào slide:** Chắc có bạn đang lo: "Nối hết vào một hub, vậy dev có lọt sang prod không?" Đây là các VPC dev, các VPC prod và một VPC shared services, cùng gắn vào một hub.
- **Click 1:** Hub có thể có nhiều route table. Hai từ cần nhớ: association là VPC dùng table nào; propagation là table học được route nào. Giống thang máy chung cư dùng thẻ từ: cùng một thang máy, nhưng thẻ của bạn chỉ bấm được tầng nhà bạn và tầng hầm gửi xe. Table của dev học dev và shared services.
- **Click 2:** Table của prod học prod và shared services.
- **Click 3:** Nên packet từ dev sang prod bị chặn - không có route - nhưng cả dev lẫn prod đều tới được shared services, như ai cũng xuống được tầng hầm. Một hub, hai thế giới tách biệt.

## Slide 29 - One egress VPC gives every team a way out

Khiêm. Khoảng 1 phút 30 giây. Bốn bước: vào slide, rồi 3 click.

- **Vào slide:** Lực có nói peering không dùng chung đường ra được. Nên hiện tại mỗi team tự trả tiền NAT gateway riêng - NAT gateway là cổng ra internet cho các instance private. Mỗi cái 0,059 đô mỗi giờ ở Singapore, cho mỗi Availability Zone. Đếm thử xem có bao nhiêu cái.
- **Click 1:** Có hub rồi, team nào cũng gửi 0.0.0.0/0 về Transit Gateway. Network team chạy một egress VPC với mỗi Availability Zone một NAT gateway, một firewall, và internet gateway. Giống khu công nghiệp: thay vì mỗi nhà máy tự mở một cổng ra quốc lộ, cả khu dùng chung một cổng lớn có trạm bảo vệ.
- **Click 2:** Một packet từ Fraud đi vào hub, qua firewall, qua NAT, rồi ra ngoài. Một chỗ duy nhất để theo dõi và kiểm soát mọi thứ rời khỏi ngân hàng.
- **Click 3:** Nhưng đây là đánh đổi, không phải luật: ít NAT gateway hơn, mà mỗi gigabyte qua hub lại tốn 0,02 đô - như phí cầu đường. Một VPC có traffic cực lớn thì tự có NAT riêng vẫn có thể rẻ hơn.

## Slide 30 - One hub link joins core banking to every team

Khiêm. Khoảng 1 phút 30 giây. Bốn bước: vào slide, rồi 3 click.

- **Vào slide:** Giờ tới data center riêng của ngân hàng. Core banking - tài khoản, số dư của khách - vẫn chạy on-premises, trên dải 172.16.0.0/16.
- **Click 1:** Với peering thì không có edge-to-edge routing, nên VPC nào cũng phải tự kéo một đường riêng về data center. Năm team, năm đường. Gạch bỏ.
- **Click 2:** Với hub, data center chỉ nối một lần, bằng một attachment. Như cả khu chung cư chỉ cần một đường ống nước chính từ nhà máy, không phải mỗi căn hộ tự kéo ống riêng.
- **Click 3:** Packet của Payments đi vào hub và tới core banking. Route table của hub có một dòng: 172.16.0.0/16 đi VPN. Một đường, mọi team dùng chung. Reference architecture Open Banking của AWS vẽ đúng hình này.

## Slide 31 - VPN is up in hours; Direct Connect is private

Khiêm. Khoảng 1 phút. Ba bước: vào slide, rồi 2 click.

- **Vào slide:** Đường về nhà đó có hai cách xây. Thứ nhất, Site-to-Site VPN: một đường hầm mã hóa chạy trên internet. Giống gửi hàng qua dịch vụ chuyển phát công cộng nhưng thùng hàng được khóa kỹ: đi chung đường với mọi người, nhưng không ai mở được. Dựng trong vài giờ, tới 1,25 gigabit mỗi giây cho mỗi tunnel.
- **Click 1:** Thứ hai, Direct Connect: một đường truyền riêng từ data center vào AWS, qua một điểm colocation. 1, 10 hoặc 100 gigabit, độ trễ ổn định. Giống làm một con đường riêng chỉ xe của mình chạy: không kẹt xe, nhưng phải đợi vài tuần mới thi công xong.
- **Click 2:** Ngân hàng thường chạy cả hai: Direct Connect là đường chính, VPN làm đường dự phòng - như có đường riêng nhưng vẫn giữ sẵn số của dịch vụ chuyển phát. Gộp lại, đó là hybrid cloud.

## Slide 32 - A bank gives every way in and out its own account

Khiêm. Khoảng 1 phút 30 giây. Bốn bước: vào slide, rồi 3 click.

- **Vào slide:** Giờ mình lùi ra xem một ngân hàng thật dựng cái này thế nào. Đây là hub trong Network account, với các account của team gắn vào, như lúc nãy.
- **Click 1:** Ngân hàng còn đi xa hơn: mỗi đường vào hoặc ra đều có account riêng. Internet inbound - khách hàng đi vào. Third-party - đối tác, nhà cung cấp. Data center. Office network - mạng văn phòng nhân viên. Mỗi cái gắn vào hub. Các bạn để ý một chi nhánh ngân hàng ngoài đời: cửa chính cho khách, cửa sau cho xe chở tiền, cửa riêng cho nhân viên - cửa nào cũng có bảo vệ riêng và sổ ghi riêng.
- **Click 2:** Thêm một account nữa: Security account, chứa inspection VPC. Mọi luồng đều đi qua đây.
- **Click 3:** Sao phải tách nhiều account vậy? Quyền riêng, log riêng, vùng ảnh hưởng nhỏ. Security Reference Architecture của AWS đặt các VPC này chung trong một Network account; ngân hàng thường tách mỗi cửa thành một account riêng. Một anh làm ngân hàng lâu năm đã review bài này và xác nhận đúng mô hình đó.

## Slide 33 - Every way in or out crosses one inspection VPC

Khiêm. Khoảng 1 phút 30 giây. Bốn bước: vào slide, rồi 3 click.

- **Vào slide:** Bên trong inspection VPC: một subnet cho attachment, một Gateway Load Balancer endpoint, Gateway Load Balancer, và một hàng máy ảo firewall của một hãng bảo mật bên thứ ba. Hãy hình dung khu soi chiếu an ninh ở sân bay.
- **Click 1:** Một packet từ đối tác third-party đi vào hub. Route table của hub đẩy nó vào inspection VPC trước: qua endpoint, qua load balancer, vào một firewall. Load balancer giống người xếp hàng ở sân bay: chia hành khách ra các máy soi đang rảnh. Nó bọc packet trong GENEVE - như bỏ hành lý vào khay nhưng vẫn giữ nguyên thẻ hành lý - nên firewall vẫn thấy nguồn và đích ban đầu.
- **Click 2:** Firewall cho qua thì packet quay lại hub, rồi đi tiếp tới Payments.
- **Click 3:** Có một thiết lập rất quan trọng: appliance mode trên attachment. Nó giữ cả chiều đi và chiều về của một luồng qua cùng một firewall. Giống như đi qua cửa an ninh: lúc ra phải gặp đúng quầy đã soi lúc vào; gặp quầy khác chưa từng thấy mình thì bị giữ lại. Không bật, gói trả lời có thể bị drop. Nếu thích hàng của AWS, AWS Network Firewall cũng đặt được vào đúng chỗ này. Và đây là câu trả lời cho ý Lực để lại ở slide 23: ngân hàng bỏ qua peering vì một peering sẽ đi vòng qua toàn bộ khu soi chiếu này.

## Slide 34 - The hub costs one extra hop and a charge per hour and per gigabyte

Khiêm. Khoảng 1 phút. Ba bước: vào slide, rồi 2 click.

- **Vào slide:** Không có gì miễn phí. Peering đi thẳng từ app tới Payments; hub thêm một chặng ở giữa, độ trễ tăng một chút - như bay nối chuyến thì luôn lâu hơn bay thẳng một ít.
- **Click 1:** Và tốn tiền: ở Singapore, 0,07 đô mỗi attachment mỗi giờ, cộng 0,02 đô mỗi gigabyte gửi vào hub. Peering thì tạo miễn phí, data trong cùng Availability Zone cũng miễn phí.
- **Click 2:** Một tin vui: từ năm 2024, rule inbound của security group đã tham chiếu được group ở bên kia hub, trong cùng Region, khi bật tùy chọn này ở gateway và ở attachment. Anh bảo vệ của Lực vẫn nhận ra khách quen dù khách đi qua hub.

## Slide 35 - One hub for every VPC and the way home

Khiêm. Khoảng 30 giây. Một bước.

- **Vào slide:** Gói phần Transit Gateway trong ba ô. Một hub, mỗi VPC một attachment. Routing bắc cầu, tách biệt bằng route table. Và một cổng ra chung, cộng một đường về data center. Vậy cuối cùng chọn cái nào?

## Slide 36 - Peering costs less in dollars; the hub pays back in effort as VPCs grow

Khiêm. Khoảng 1 phút 30 giây. Ba bước: vào slide, rồi 2 click.

- **Vào slide:** Cùng lượng traffic, giá Singapore, hai kiểu chi phí. Ba VPC: peering khoảng 10 đô một tháng; hub khoảng 183. Ba peering so với ba attachment phải quản lý.
- **Click 1:** Mười VPC: peering vẫn khoảng 10 đô, hub khoảng 541. Nhưng giờ là bốn mươi lăm peering phải quản lý, so với mười attachment.
- **Click 2:** Nên trên hóa đơn, peering luôn rẻ hơn. Hub trả lại bằng công sức khi số VPC tăng. Giống tự nấu ăn và đặt cơm văn phòng: tự nấu rẻ hơn, nhưng nấu cho bốn mươi người mỗi ngày thì bạn sẽ muốn trả tiền cho người khác lo. Trả bằng tiền, hoặc trả bằng công sức.

## Slide 37 - Count your VPCs, check the traffic, then pick

Khiêm. Khoảng 1 phút 30 giây. Sáu bước: vào slide, rồi 5 click.

- **Vào slide:** Cả buổi hôm nay gói lại trong một bảng. Cầm sơ đồ của bạn lên và đi dần từng dòng.
- **Click 1:** Hai hoặc ba VPC, không có traffic đi xuyên qua: peering. Rẻ, nhanh, đơn giản - vài cây cầu là đủ.
- **Click 2:** Nhiều VPC, hoặc có traffic phải đi xuyên qua: Transit Gateway.
- **Click 3:** Dev và prod phải tách nhau: route table của Transit Gateway.
- **Click 4:** Cần cổng ra chung, hoặc nối về data center riêng: Transit Gateway, với centralized egress, VPN hoặc Direct Connect.
- **Click 5:** Và ngân hàng, hay bất kỳ hệ thống nào bị quản lý chặt mà mọi luồng phải được kiểm tra: Transit Gateway ngay từ ngày đầu, vì traffic peering đi vòng qua inspection VPC.

## Slide 38 - Questions?

Lực và Khiêm. Thời gian mở. Một bước.

- **Vào slide (Khiêm):** Phần của tụi mình tới đây là hết. Mời Lực lên cùng. Các bạn có câu hỏi gì không? Câu về VPC cơ bản và peering thì Lực trả lời; về hub, mạng ngân hàng hay giá thì mình trả lời.

## Slide 39 - Thank you for staying connected through every hop

Khiêm, Lực cùng đứng. Khoảng 30 giây. Một bước.

- **Vào slide (Khiêm):** Cảm ơn mọi người đã giữ kết nối với tụi mình qua từng chặng của buổi hôm nay. Muốn lấy slide hay trao đổi thêm, các bạn quét QR để tới LinkedIn và GitHub. Cảm ơn mọi người.
