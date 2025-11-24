import { GradeLevel, Question, QuestionType, Topic } from "./types";

// Chủ đề theo chuẩn Chương trình GDPT 2018 (Sách Kết nối tri thức)
export const TOPICS: Topic[] = [
  // --- LỚP 6 ---
  {
    id: 'g6_theme_a',
    title: 'Thông tin & Dữ liệu',
    description: 'Thông tin, dữ liệu, bit, đơn vị lưu trữ, biểu diễn văn bản/hình ảnh/âm thanh.',
    grade: GradeLevel.GRADE_6,
    icon: 'A',
    theme: 'Chủ đề A'
  },
  {
    id: 'g6_theme_b',
    title: 'Mạng & Internet',
    description: 'Mạng máy tính, Web, tìm kiếm thông tin, thư điện tử.',
    grade: GradeLevel.GRADE_6,
    icon: 'B',
    theme: 'Chủ đề B'
  },
  {
    id: 'g6_theme_e',
    title: 'Soạn thảo văn bản',
    description: 'Định dạng, tìm kiếm thay thế, in ấn, sơ đồ tư duy.',
    grade: GradeLevel.GRADE_6,
    icon: 'E',
    theme: 'Chủ đề E'
  },
  {
    id: 'g6_theme_f',
    title: 'Thuật toán cơ bản',
    description: 'Khái niệm thuật toán, sơ đồ khối, cấu trúc tuần tự/rẽ nhánh/lặp.',
    grade: GradeLevel.GRADE_6,
    icon: 'F',
    theme: 'Chủ đề F'
  },

  // --- LỚP 7 ---
  {
    id: 'g7_theme_a',
    title: 'Thiết bị & HĐH',
    description: 'Thiết bị vào/ra, cổng kết nối, hệ điều hành, quản lý tệp tin.',
    grade: GradeLevel.GRADE_7,
    icon: 'A',
    theme: 'Chủ đề A'
  },
  {
    id: 'g7_theme_d',
    title: 'Ứng xử trên mạng',
    description: 'Mạng xã hội, nghiện internet, mã độc, văn hóa ứng xử.',
    grade: GradeLevel.GRADE_7,
    icon: 'D',
    theme: 'Chủ đề D'
  },
  {
    id: 'g7_theme_e',
    title: 'Bảng tính Excel',
    description: 'Địa chỉ ô, công thức, hàm (Sum, Average...), sắp xếp, lọc.',
    grade: GradeLevel.GRADE_7,
    icon: 'E',
    theme: 'Chủ đề E'
  },
  {
    id: 'g7_theme_f',
    title: 'Thuật toán sắp xếp',
    description: 'Tìm kiếm tuần tự/nhị phân, sắp xếp nổi bọt/chọn.',
    grade: GradeLevel.GRADE_7,
    icon: 'F',
    theme: 'Chủ đề F'
  },

  // --- LỚP 8 ---
  {
    id: 'g8_theme_a',
    title: 'Máy tính & Lịch sử',
    description: 'Lịch sử phát triển máy tính, biểu diễn dữ liệu nhị phân.',
    grade: GradeLevel.GRADE_8,
    icon: 'A',
    theme: 'Chủ đề A'
  },
  {
    id: 'g8_theme_c',
    title: 'Thông tin số',
    description: 'Lọc tin giả, đạo đức pháp luật số, bản quyền.',
    grade: GradeLevel.GRADE_8,
    icon: 'C',
    theme: 'Chủ đề C'
  },
  {
    id: 'g8_theme_f_python',
    title: 'Lập trình Python',
    description: 'Biến, kiểu dữ liệu, If-else, vòng lặp For/While.',
    grade: GradeLevel.GRADE_8,
    icon: 'F',
    theme: 'Chủ đề F'
  },
  {
    id: 'g8_theme_f_list',
    title: 'Dãy số & Biểu đồ',
    description: 'Kiểu dữ liệu danh sách (List), trực quan hóa dữ liệu.',
    grade: GradeLevel.GRADE_8,
    icon: 'F',
    theme: 'Chủ đề F'
  },

  // --- LỚP 9 ---
  {
    id: 'g9_theme_a',
    title: 'CNTT & Đời sống',
    description: 'Trí tuệ nhân tạo (AI), IoT, tác động của CNTT.',
    grade: GradeLevel.GRADE_9,
    icon: 'A',
    theme: 'Chủ đề A'
  },
  {
    id: 'g9_theme_d',
    title: 'Luật & Nghề nghiệp',
    description: 'Pháp luật CNTT, đạo đức, định hướng nghề nghiệp Tin học.',
    grade: GradeLevel.GRADE_9,
    icon: 'D',
    theme: 'Chủ đề D'
  },
  {
    id: 'g9_theme_e',
    title: 'Đa phương tiện',
    description: 'Làm bài trình chiếu nâng cao, biên tập video, phần mềm mô phỏng.',
    grade: GradeLevel.GRADE_9,
    icon: 'E',
    theme: 'Chủ đề E'
  },
  {
    id: 'g9_theme_f',
    title: 'Lập trình Hàm',
    description: 'Hàm trong Python, thư viện, chia nhỏ bài toán.',
    grade: GradeLevel.GRADE_9,
    icon: 'F',
    theme: 'Chủ đề F'
  },
];

export const MOCK_QUESTIONS: Question[] = [
  // =================================================================
  // LỚP 6 - CHỦ ĐỀ A: THÔNG TIN & DỮ LIỆU
  // =================================================================
  {
    id: 'g6_a_1', topicId: 'g6_theme_a', grade: GradeLevel.GRADE_6, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Thông tin là gì?',
    options: ['Các con số và văn bản', 'Những gì đem lại hiểu biết cho con người', 'Hình ảnh và âm thanh', 'Vật mang tin'],
    correctAnswer: 'Những gì đem lại hiểu biết cho con người',
    explanation: 'Thông tin là những gì mang lại sự hiểu biết về thế giới xung quanh và về chính con người.'
  },
  {
    id: 'g6_a_2', topicId: 'g6_theme_a', grade: GradeLevel.GRADE_6, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Một quyển sách giáo khoa là ví dụ của?',
    options: ['Thông tin', 'Dữ liệu', 'Vật mang tin', 'Tín hiệu'],
    correctAnswer: 'Vật mang tin',
    explanation: 'Vật mang tin là phương tiện dùng để lưu trữ và truyền tải thông tin.'
  },
  {
    id: 'g6_a_3', topicId: 'g6_theme_a', grade: GradeLevel.GRADE_6, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Dữ liệu trong máy tính được biểu diễn dưới dạng nào?',
    options: ['Hệ thập phân', 'Dãy bit (0 và 1)', 'Ký tự alphabet', 'Sóng âm thanh'],
    correctAnswer: 'Dãy bit (0 và 1)',
    explanation: 'Máy tính sử dụng hệ nhị phân gồm 0 và 1 để xử lý dữ liệu.'
  },
  {
    id: 'g6_a_4', topicId: 'g6_theme_a', grade: GradeLevel.GRADE_6, type: QuestionType.MULTIPLE_CHOICE,
    text: '1 Byte bằng bao nhiêu Bit?',
    options: ['8', '10', '2', '16'],
    correctAnswer: '8',
    explanation: 'Quy ước chuẩn: 1 Byte = 8 Bit.'
  },
  {
    id: 'g6_a_5', topicId: 'g6_theme_a', grade: GradeLevel.GRADE_6, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Để biểu diễn một trạng thái bóng đèn Tắt hoặc Bật, ta cần ít nhất mấy bit?',
    options: ['1 bit', '2 bit', '1 byte', '10 bit'],
    correctAnswer: '1 bit',
    explanation: '1 bit có 2 trạng thái (0 hoặc 1) đủ để biểu diễn Tắt/Bật.'
  },
  {
    id: 'g6_a_6', topicId: 'g6_theme_a', grade: GradeLevel.GRADE_6, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Đơn vị đo dung lượng nào lớn nhất trong các đơn vị sau?',
    options: ['GB', 'MB', 'KB', 'Byte'],
    correctAnswer: 'GB',
    explanation: '1 GB = 1024 MB > KB > Byte.'
  },
  {
    id: 'g6_a_7', topicId: 'g6_theme_a', grade: GradeLevel.GRADE_6, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Quá trình "Mã hóa thông tin" là gì?',
    options: ['Chuyển thông tin thành dữ liệu số', 'Gửi thông tin đi xa', 'In thông tin ra giấy', 'Xóa thông tin'],
    correctAnswer: 'Chuyển thông tin thành dữ liệu số',
    explanation: 'Là bước chuyển đổi thông tin thực tế thành dãy bit để máy tính xử lý.'
  },
  {
    id: 'g6_a_8', topicId: 'g6_theme_a', grade: GradeLevel.GRADE_6, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Ba dạng thông tin cơ bản thường gặp là?',
    options: ['Văn bản, Hình ảnh, Âm thanh', 'Chữ viết, Con số, Kí hiệu', 'Phim, Nhạc, Truyện', 'Bit, Byte, Megabyte'],
    correctAnswer: 'Văn bản, Hình ảnh, Âm thanh',
    explanation: 'Đây là 3 dạng thông tin phổ biến nhất.'
  },
  {
    id: 'g6_a_9', topicId: 'g6_theme_a', grade: GradeLevel.GRADE_6, type: QuestionType.ESSAY,
    text: 'Em hãy giải thích sự khác nhau giữa Thông tin và Dữ liệu. Cho ví dụ.',
    aiPromptContext: 'Thông tin là nội dung, ý nghĩa. Dữ liệu là hình thức thể hiện (số, chữ, hình). Ví dụ: Con số 38 (dữ liệu) -> Nhiệt độ cơ thể là 38 độ C (thông tin).'
  },
  {
    id: 'g6_a_10', topicId: 'g6_theme_a', grade: GradeLevel.GRADE_6, type: QuestionType.ESSAY,
    text: 'Tại sao máy tính cần phải chuyển đổi mọi thứ thành dãy bit?',
    aiPromptContext: 'Vì máy tính hoạt động bằng điện, chỉ nhận biết được 2 trạng thái có điện (1) và không điện (0).'
  },
  {
    id: 'g6_a_11', topicId: 'g6_theme_a', grade: GradeLevel.GRADE_6, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Thẻ nhớ điện thoại 32GB lưu được khoảng bao nhiêu ảnh nếu mỗi ảnh nặng 4MB?',
    options: ['Khoảng 8000 ảnh', 'Khoảng 800 ảnh', 'Khoảng 80000 ảnh', 'Khoảng 80 ảnh'],
    correctAnswer: 'Khoảng 8000 ảnh',
    explanation: '32GB = 32 * 1024 MB = 32768 MB. 32768 / 4 = 8192 ảnh.'
  },
  {
    id: 'g6_a_12', topicId: 'g6_theme_a', grade: GradeLevel.GRADE_6, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Các bước xử lý thông tin của máy tính là?',
    options: ['Input -> Xử lý -> Output', 'Xử lý -> Input -> Output', 'Output -> Xử lý -> Input', 'Chỉ có Xử lý'],
    correctAnswer: 'Input -> Xử lý -> Output',
    explanation: 'Quy trình chuẩn: Nhập -> Xử lý/Lưu trữ -> Xuất.'
  },
  // ... thêm các câu hỏi khác cho đủ 20 câu
  {
    id: 'g6_a_13', topicId: 'g6_theme_a', grade: GradeLevel.GRADE_6, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Thiết bị nào sau đây vừa là vật mang tin vừa là thiết bị lưu trữ?',
    options: ['USB', 'Màn hình', 'Bàn phím', 'Loa'],
    correctAnswer: 'USB',
    explanation: 'USB lưu trữ dữ liệu bên trong nó.'
  },
  {
    id: 'g6_a_14', topicId: 'g6_theme_a', grade: GradeLevel.GRADE_6, type: QuestionType.ESSAY,
    text: 'Em hãy nêu ví dụ về việc số hóa âm thanh trong thực tế.',
    aiPromptContext: 'Ghi âm bài hát vào điện thoại, chuyển giọng nói thành văn bản.'
  },

  // =================================================================
  // LỚP 6 - CHỦ ĐỀ B: MẠNG & INTERNET
  // =================================================================
  {
    id: 'g6_b_1', topicId: 'g6_theme_b', grade: GradeLevel.GRADE_6, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Mạng máy tính là gì?',
    options: ['Tập hợp các máy tính kết nối với nhau', 'Nhiều máy tính đặt gần nhau', 'Một máy tính nối với máy in', 'Hệ thống điện'],
    correctAnswer: 'Tập hợp các máy tính kết nối với nhau',
    explanation: 'Mạng là sự kết nối để chia sẻ tài nguyên.'
  },
  {
    id: 'g6_b_2', topicId: 'g6_theme_b', grade: GradeLevel.GRADE_6, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Mạng Internet có phạm vi như thế nào?',
    options: ['Toàn cầu', 'Trong một tòa nhà', 'Trong một thành phố', 'Trong một gia đình'],
    correctAnswer: 'Toàn cầu',
    explanation: 'Internet là mạng của các mạng, kết nối toàn thế giới.'
  },
  {
    id: 'g6_b_3', topicId: 'g6_theme_b', grade: GradeLevel.GRADE_6, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Thiết bị đầu cuối (Terminal) trong mạng thường là?',
    options: ['Máy tính, điện thoại, máy in', 'Dây cáp mạng', 'Bộ chia tín hiệu', 'Sóng wifi'],
    correctAnswer: 'Máy tính, điện thoại, máy in',
    explanation: 'Thiết bị người dùng trực tiếp sử dụng.'
  },
  {
    id: 'g6_b_4', topicId: 'g6_theme_b', grade: GradeLevel.GRADE_6, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Trình duyệt Web (Web Browser) dùng để làm gì?',
    options: ['Truy cập và xem các trang web', 'Soạn thảo văn bản', 'Vẽ hình', 'Chơi game offline'],
    correctAnswer: 'Truy cập và xem các trang web',
    explanation: 'Ví dụ: Chrome, Firefox, Edge.'
  },
  {
    id: 'g6_b_5', topicId: 'g6_theme_b', grade: GradeLevel.GRADE_6, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Máy tìm kiếm (Search Engine) phổ biến nhất là?',
    options: ['Google', 'Word', 'Excel', 'Windows'],
    correctAnswer: 'Google',
    explanation: 'Google Search là công cụ tìm kiếm phổ biến nhất.'
  },
  {
    id: 'g6_b_6', topicId: 'g6_theme_b', grade: GradeLevel.GRADE_6, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Từ khóa tìm kiếm (Keyword) là gì?',
    options: ['Từ hoặc cụm từ mô tả nội dung cần tìm', 'Mật khẩu đăng nhập', 'Tên của máy tính', 'Địa chỉ IP'],
    correctAnswer: 'Từ hoặc cụm từ mô tả nội dung cần tìm',
    explanation: 'Người dùng nhập từ khóa để máy tìm kiếm trả về kết quả.'
  },
  {
    id: 'g6_b_7', topicId: 'g6_theme_b', grade: GradeLevel.GRADE_6, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Mạng không dây sử dụng gì để truyền thông tin?',
    options: ['Sóng điện từ', 'Dây cáp đồng', 'Dây cáp quang', 'Ống nước'],
    correctAnswer: 'Sóng điện từ',
    explanation: 'Wifi, Bluetooth dùng sóng vô tuyến.'
  },
  {
    id: 'g6_b_8', topicId: 'g6_theme_b', grade: GradeLevel.GRADE_6, type: QuestionType.ESSAY,
    text: 'Em hãy nêu 3 lợi ích của việc sử dụng Internet trong học tập.',
    aiPromptContext: 'Tìm tài liệu nhanh chóng, học trực tuyến, trao đổi bài với bạn bè.'
  },
  {
    id: 'g6_b_9', topicId: 'g6_theme_b', grade: GradeLevel.GRADE_6, type: QuestionType.ESSAY,
    text: 'Thế nào là bản quyền thông tin trên Internet? Em cần làm gì khi sử dụng thông tin của người khác?',
    aiPromptContext: 'Bản quyền là quyền sở hữu của tác giả. Cần trích dẫn nguồn, xin phép nếu cần.'
  },
  {
    id: 'g6_b_10', topicId: 'g6_theme_b', grade: GradeLevel.GRADE_6, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Thành phần nào KHÔNG phải là của mạng máy tính?',
    options: ['Bàn ghế', 'Thiết bị đầu cuối', 'Thiết bị kết nối', 'Phần mềm mạng'],
    correctAnswer: 'Bàn ghế',
    explanation: 'Bàn ghế là vật dụng nội thất, không tham gia truyền tin.'
  },
  // Thêm câu hỏi Vận dụng
  {
    id: 'g6_b_11', topicId: 'g6_theme_b', grade: GradeLevel.GRADE_6, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Khi thấy một trang web có nội dung xấu, độc hại, em nên làm gì?',
    options: ['Thoát ra ngay và báo cho người lớn', 'Chia sẻ cho bạn bè xem', 'Tò mò xem tiếp', 'Lưu lại máy'],
    correctAnswer: 'Thoát ra ngay và báo cho người lớn',
    explanation: 'Hành động an toàn và đúng đắn.'
  },

  // =================================================================
  // LỚP 6 - CHỦ ĐỀ E: SOẠN THẢO VĂN BẢN
  // =================================================================
  {
    id: 'g6_e_1', topicId: 'g6_theme_e', grade: GradeLevel.GRADE_6, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Phần mềm nào sau đây dùng để soạn thảo văn bản?',
    options: ['Microsoft Word', 'Microsoft Excel', 'Paint', 'Scratch'],
    correctAnswer: 'Microsoft Word',
    explanation: 'Word là phần mềm soạn thảo phổ biến.'
  },
  {
    id: 'g6_e_2', topicId: 'g6_theme_e', grade: GradeLevel.GRADE_6, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Để lưu văn bản, ta nhấn tổ hợp phím nào?',
    options: ['Ctrl + S', 'Ctrl + O', 'Ctrl + N', 'Ctrl + P'],
    correctAnswer: 'Ctrl + S',
    explanation: 'S là viết tắt của Save (Lưu).'
  },
  {
    id: 'g6_e_3', topicId: 'g6_theme_e', grade: GradeLevel.GRADE_6, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Căn lề giữa văn bản dùng phím tắt nào?',
    options: ['Ctrl + E', 'Ctrl + L', 'Ctrl + R', 'Ctrl + J'],
    correctAnswer: 'Ctrl + E',
    explanation: 'Center (Giữa) được gán phím tắt Ctrl+E.'
  },
  {
    id: 'g6_e_4', topicId: 'g6_theme_e', grade: GradeLevel.GRADE_6, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Công cụ "Find" (Tìm kiếm) giúp chúng ta làm gì?',
    options: ['Tìm nhanh một từ/cụm từ', 'Sửa lỗi chính tả tự động', 'Định dạng phông chữ', 'Tạo bảng'],
    correctAnswer: 'Tìm nhanh một từ/cụm từ',
    explanation: 'Giúp định vị từ khóa trong văn bản dài.'
  },
  {
    id: 'g6_e_5', topicId: 'g6_theme_e', grade: GradeLevel.GRADE_6, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Sơ đồ tư duy (Mind Map) có tác dụng gì?',
    options: ['Tóm tắt và ghi nhớ kiến thức', 'Vẽ tranh phong cảnh', 'Soạn thảo đơn từ', 'Tính toán'],
    correctAnswer: 'Tóm tắt và ghi nhớ kiến thức',
    explanation: 'Giúp tổ chức thông tin trực quan.'
  },
  {
    id: 'g6_e_6', topicId: 'g6_theme_e', grade: GradeLevel.GRADE_6, type: QuestionType.ESSAY,
    text: 'Em hãy nêu các bước để chèn một bảng (Table) gồm 3 cột 4 hàng vào văn bản.',
    aiPromptContext: 'Insert -> Table -> Kéo chọn 3x4 ô hoặc chọn Insert Table nhập số dòng/cột.'
  },
  {
    id: 'g6_e_7', topicId: 'g6_theme_e', grade: GradeLevel.GRADE_6, type: QuestionType.ESSAY,
    text: 'Tại sao cần định dạng văn bản? (Phông chữ, màu sắc, căn lề...)',
    aiPromptContext: 'Giúp văn bản đẹp, dễ đọc, nhấn mạnh nội dung quan trọng, chuyên nghiệp hơn.'
  },
  {
    id: 'g6_e_8', topicId: 'g6_theme_e', grade: GradeLevel.GRADE_6, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Phím nào dùng để xóa ký tự phía TRƯỚC con trỏ soạn thảo?',
    options: ['Backspace', 'Delete', 'Enter', 'Shift'],
    correctAnswer: 'Backspace',
    explanation: 'Backspace xóa bên trái (trước), Delete xóa bên phải (sau).'
  },
  {
    id: 'g6_e_9', topicId: 'g6_theme_e', grade: GradeLevel.GRADE_6, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Để in văn bản ra giấy, ta vào thực đơn (Menu) nào?',
    options: ['File -> Print', 'Home -> Print', 'Insert -> Print', 'View -> Print'],
    correctAnswer: 'File -> Print',
    explanation: 'Lệnh in nằm trong File (Tệp).'
  },

  // =================================================================
  // LỚP 6 - CHỦ ĐỀ F: THUẬT TOÁN
  // =================================================================
  {
    id: 'g6_f_1', topicId: 'g6_theme_f', grade: GradeLevel.GRADE_6, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Thuật toán là gì?',
    options: ['Dãy các chỉ dẫn bước để giải quyết vấn đề', 'Một bài toán khó', 'Một chương trình máy tính', 'Một sơ đồ'],
    correctAnswer: 'Dãy các chỉ dẫn bước để giải quyết vấn đề',
    explanation: 'Định nghĩa cơ bản của thuật toán.'
  },
  {
    id: 'g6_f_2', topicId: 'g6_theme_f', grade: GradeLevel.GRADE_6, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Input của bài toán "Pha trà sữa" là gì?',
    options: ['Trà, sữa, nước sôi, đường', 'Ly trà sữa thơm ngon', 'Cái ấm đun nước', 'Người pha trà'],
    correctAnswer: 'Trà, sữa, nước sôi, đường',
    explanation: 'Nguyên liệu đầu vào.'
  },
  {
    id: 'g6_f_3', topicId: 'g6_theme_f', grade: GradeLevel.GRADE_6, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Trong sơ đồ khối, hình thoi dùng để thể hiện gì?',
    options: ['Kiểm tra điều kiện', 'Bắt đầu', 'Tính toán', 'Nhập xuất'],
    correctAnswer: 'Kiểm tra điều kiện',
    explanation: 'Hình thoi dùng cho cấu trúc rẽ nhánh (Đúng/Sai).'
  },
  {
    id: 'g6_f_4', topicId: 'g6_theme_f', grade: GradeLevel.GRADE_6, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Cấu trúc tuần tự nghĩa là gì?',
    options: ['Thực hiện lần lượt từ trên xuống dưới', 'Thực hiện lặp đi lặp lại', 'Thực hiện nhảy cóc', 'Chỉ thực hiện khi đúng'],
    correctAnswer: 'Thực hiện lần lượt từ trên xuống dưới',
    explanation: 'Các bước diễn ra theo thứ tự.'
  },
  {
    id: 'g6_f_5', topicId: 'g6_theme_f', grade: GradeLevel.GRADE_6, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Cấu trúc rẽ nhánh thường có dạng nào?',
    options: ['Nếu ... thì ...', 'Lặp ... cho đến khi ...', 'Làm ... sau đó làm ...', 'Bắt đầu ... Kết thúc'],
    correctAnswer: 'Nếu ... thì ...',
    explanation: 'If ... then ... (Nếu điều kiện đúng thì làm...).'
  },
  {
    id: 'g6_f_6', topicId: 'g6_theme_f', grade: GradeLevel.GRADE_6, type: QuestionType.ESSAY,
    text: 'Mô tả thuật toán "Qua đường an toàn" bằng liệt kê bước.',
    aiPromptContext: '1. Quan sát đèn tín hiệu. 2. Nếu đèn đỏ -> Dừng lại. 3. Nếu đèn xanh -> Quan sát xe 2 bên -> Đi qua vạch kẻ đường.'
  },
  {
    id: 'g6_f_7', topicId: 'g6_theme_f', grade: GradeLevel.GRADE_6, type: QuestionType.ESSAY,
    text: 'Vẽ (mô tả) sơ đồ khối cho việc: Nếu trời mưa thì mặc áo mưa, ngược lại thì đội mũ.',
    aiPromptContext: 'Bắt đầu -> Kiểm tra "Trời mưa?" -> (Đúng: Mặc áo mưa) / (Sai: Đội mũ) -> Kết thúc.'
  },

  // =================================================================
  // LỚP 7 - CHỦ ĐỀ A: THIẾT BỊ & HĐH
  // =================================================================
  {
    id: 'g7_a_1', topicId: 'g7_theme_a', grade: GradeLevel.GRADE_7, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Thiết bị vào (Input Device) gồm những gì?',
    options: ['Bàn phím, Chuột, Micro', 'Màn hình, Loa, Máy in', 'CPU, RAM, Ổ cứng', 'USB, Dây mạng'],
    correctAnswer: 'Bàn phím, Chuột, Micro',
    explanation: 'Dùng để đưa thông tin vào máy tính.'
  },
  {
    id: 'g7_a_2', topicId: 'g7_theme_a', grade: GradeLevel.GRADE_7, type: QuestionType.MULTIPLE_CHOICE,
    text: 'CPU là viết tắt của?',
    options: ['Central Processing Unit', 'Central Power Unit', 'Control Processing Unit', 'Computer Personal Unit'],
    correctAnswer: 'Central Processing Unit',
    explanation: 'Bộ xử lý trung tâm.'
  },
  {
    id: 'g7_a_3', topicId: 'g7_theme_a', grade: GradeLevel.GRADE_7, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Phần mềm hệ thống quan trọng nhất là?',
    options: ['Hệ điều hành', 'Phần mềm soạn thảo', 'Trình duyệt web', 'Phần mềm diệt virus'],
    correctAnswer: 'Hệ điều hành',
    explanation: 'OS (Operating System) quản lý mọi hoạt động.'
  },
  {
    id: 'g7_a_4', topicId: 'g7_theme_a', grade: GradeLevel.GRADE_7, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Tệp tin (File) thường có phần mở rộng để làm gì?',
    options: ['Để máy tính biết loại tệp và phần mềm mở nó', 'Để cho đẹp', 'Để tăng dung lượng', 'Để bảo mật'],
    correctAnswer: 'Để máy tính biết loại tệp và phần mềm mở nó',
    explanation: 'Ví dụ: .docx là Word, .mp3 là nhạc.'
  },
  {
    id: 'g7_a_5', topicId: 'g7_theme_a', grade: GradeLevel.GRADE_7, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Thao tác nào an toàn khi ngắt USB khỏi máy tính?',
    options: ['Chọn Eject (Safely Remove) rồi rút', 'Rút ngay lập tức', 'Tắt máy tính rồi rút', 'Vừa chép dữ liệu vừa rút'],
    correctAnswer: 'Chọn Eject (Safely Remove) rồi rút',
    explanation: 'Tránh hỏng dữ liệu hoặc thiết bị.'
  },
  {
    id: 'g7_a_6', topicId: 'g7_theme_a', grade: GradeLevel.GRADE_7, type: QuestionType.ESSAY,
    text: 'Tại sao RAM được gọi là bộ nhớ truy cập ngẫu nhiên và dễ bay hơi?',
    aiPromptContext: 'Ngẫu nhiên: truy xuất vị trí bất kỳ nhanh chóng. Bay hơi: mất dữ liệu khi mất điện.'
  },
  {
    id: 'g7_a_7', topicId: 'g7_theme_a', grade: GradeLevel.GRADE_7, type: QuestionType.ESSAY,
    text: 'Nêu các biện pháp để bảo vệ dữ liệu trên máy tính.',
    aiPromptContext: 'Sao lưu (Backup), đặt mật khẩu, cài phần mềm diệt virus, không click link lạ.'
  },

  // =================================================================
  // LỚP 7 - CHỦ ĐỀ D: VĂN HÓA MẠNG
  // =================================================================
  {
    id: 'g7_d_1', topicId: 'g7_theme_d', grade: GradeLevel.GRADE_7, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Ưu điểm của mạng xã hội là gì?',
    options: ['Kết nối bạn bè, chia sẻ thông tin nhanh', 'Dễ bị lừa đảo', 'Tốn thời gian', 'Gây hại mắt'],
    correctAnswer: 'Kết nối bạn bè, chia sẻ thông tin nhanh',
    explanation: 'Lợi ích chính của MXH.'
  },
  {
    id: 'g7_d_2', topicId: 'g7_theme_d', grade: GradeLevel.GRADE_7, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Virus máy tính là gì?',
    options: ['Một đoạn mã độc hại có khả năng tự nhân bản', 'Một con vi khuẩn', 'Bụi bẩn trong máy', 'Phần cứng bị hỏng'],
    correctAnswer: 'Một đoạn mã độc hại có khả năng tự nhân bản',
    explanation: 'Phần mềm độc hại phá hoại hệ thống.'
  },
  {
    id: 'g7_d_3', topicId: 'g7_theme_d', grade: GradeLevel.GRADE_7, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Mật khẩu mạnh nên có đặc điểm gì?',
    options: ['Dài, chứa chữ hoa, thường, số, ký tự đặc biệt', 'Tên của mình', '123456', 'Ngày sinh nhật'],
    correctAnswer: 'Dài, chứa chữ hoa, thường, số, ký tự đặc biệt',
    explanation: 'Khó đoán để tránh bị hack.'
  },
  {
    id: 'g7_d_4', topicId: 'g7_theme_d', grade: GradeLevel.GRADE_7, type: QuestionType.ESSAY,
    text: 'Em nên làm gì khi bị bắt nạt qua mạng (Cyberbullying)?',
    aiPromptContext: 'Không phản hồi gay gắt, chặn người đó, lưu bằng chứng, báo cho cha mẹ/thầy cô.'
  },
  {
    id: 'g7_d_5', topicId: 'g7_theme_d', grade: GradeLevel.GRADE_7, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Hành vi nào sau đây là thiếu văn hóa trên mạng?',
    options: ['Dùng từ ngữ thô tục, chửi bới', 'Gửi lời cảm ơn', 'Chia sẻ bài viết hay', 'Bình luận lịch sự'],
    correctAnswer: 'Dùng từ ngữ thô tục, chửi bới',
    explanation: 'Gây mất đoàn kết và xúc phạm người khác.'
  },

  // =================================================================
  // LỚP 7 - CHỦ ĐỀ E: EXCEL
  // =================================================================
  {
    id: 'g7_e_1', topicId: 'g7_theme_e', grade: GradeLevel.GRADE_7, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Địa chỉ ô B5 nằm ở đâu?',
    options: ['Cột B, Hàng 5', 'Cột 5, Hàng B', 'Hàng B, Cột 5', 'Không có ô này'],
    correctAnswer: 'Cột B, Hàng 5',
    explanation: 'Tên cột trước, số hàng sau.'
  },
  {
    id: 'g7_e_2', topicId: 'g7_theme_e', grade: GradeLevel.GRADE_7, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Để tính tổng các ô từ A1 đến A10, ta dùng công thức?',
    options: ['=SUM(A1:A10)', '=AVERAGE(A1:A10)', '=TOTAL(A1:A10)', '=ADD(A1:A10)'],
    correctAnswer: '=SUM(A1:A10)',
    explanation: 'Hàm SUM dùng để tính tổng.'
  },
  {
    id: 'g7_e_3', topicId: 'g7_theme_e', grade: GradeLevel.GRADE_7, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Hàm MAX(10, 20, 5, 30) trả về kết quả bao nhiêu?',
    options: ['30', '5', '65', '10'],
    correctAnswer: '30',
    explanation: 'MAX tìm giá trị lớn nhất.'
  },
  {
    id: 'g7_e_4', topicId: 'g7_theme_e', grade: GradeLevel.GRADE_7, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Địa chỉ tuyệt đối có dấu gì?',
    options: ['$ (Đô la)', '# (Thăng)', '@ (A còng)', '% (Phần trăm)'],
    correctAnswer: '$ (Đô la)',
    explanation: 'Ví dụ: $A$1 không thay đổi khi sao chép.'
  },
  {
    id: 'g7_e_5', topicId: 'g7_theme_e', grade: GradeLevel.GRADE_7, type: QuestionType.ESSAY,
    text: 'Phân biệt ý nghĩa của việc Sắp xếp (Sort) và Lọc (Filter) dữ liệu.',
    aiPromptContext: 'Sắp xếp: Đổi thứ tự hàng theo quy luật (tăng/giảm). Lọc: Chỉ hiện các hàng thỏa mãn điều kiện, ẩn hàng khác.'
  },
  {
    id: 'g7_e_6', topicId: 'g7_theme_e', grade: GradeLevel.GRADE_7, type: QuestionType.ESSAY,
    text: 'Viết công thức IF để xếp loại: Nếu ĐTB (ô D2) >= 5 thì "Đạt", ngược lại "Chưa đạt".',
    aiPromptContext: '=IF(D2>=5, "Đạt", "Chưa đạt")',
  },

  // =================================================================
  // LỚP 7 - CHỦ ĐỀ F: THUẬT TOÁN SẮP XẾP
  // =================================================================
  {
    id: 'g7_f_1', topicId: 'g7_theme_f', grade: GradeLevel.GRADE_7, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Thuật toán tìm kiếm tuần tự kết thúc khi nào?',
    options: ['Tìm thấy hoặc hết danh sách', 'Tìm thấy hoặc hết danh sách', 'Khi tìm thấy phần tử lớn nhất', 'Khi hết thời gian', 'Khi máy tính nóng'],
    correctAnswer: 'Tìm thấy hoặc hết danh sách',
    explanation: 'Dừng khi thấy K hoặc đã duyệt hết mảng mà không thấy.'
  },
  {
    id: 'g7_f_2', topicId: 'g7_theme_f', grade: GradeLevel.GRADE_7, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Tìm kiếm nhị phân nhanh hơn tuần tự khi nào?',
    options: ['Danh sách đã sắp xếp và số lượng lớn', 'Danh sách ngắn', 'Danh sách lộn xộn', 'Luôn chậm hơn'],
    correctAnswer: 'Danh sách đã sắp xếp và số lượng lớn',
    explanation: 'Chia đôi không gian tìm kiếm mỗi lần giúp tốc độ cực nhanh.'
  },
  {
    id: 'g7_f_3', topicId: 'g7_theme_f', grade: GradeLevel.GRADE_7, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Thuật toán sắp xếp nổi bọt (Bubble Sort) làm gì?',
    options: ['Đổi chỗ các cặp phần tử liền kề nếu sai thứ tự', 'Chọn phần tử nhỏ nhất', 'Chia danh sách làm đôi', 'Chèn phần tử vào vị trí đúng'],
    correctAnswer: 'Đổi chỗ các cặp phần tử liền kề nếu sai thứ tự',
    explanation: 'Các phần tử "nhe" sẽ nổi dần lên.'
  },
  {
    id: 'g7_f_4', topicId: 'g7_theme_f', grade: GradeLevel.GRADE_7, type: QuestionType.ESSAY,
    text: 'Cho dãy số: 5, 2, 8, 1. Hãy mô tả vòng lặp đầu tiên của sắp xếp nổi bọt (tăng dần).',
    aiPromptContext: 'So sánh (5,2)->(2,5); (5,8)->giữ; (8,1)->(1,8). Kết quả vòng 1: 2, 5, 1, 8.'
  },

  // =================================================================
  // LỚP 8 - CHỦ ĐỀ A: MÁY TÍNH & LỊCH SỬ
  // =================================================================
  {
    id: 'g8_a_1', topicId: 'g8_theme_a', grade: GradeLevel.GRADE_8, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Chiếc máy tính cơ học đầu tiên do ai sáng chế?',
    options: ['Pascal', 'Charles Babbage', 'Alan Turing', 'Bill Gates'],
    correctAnswer: 'Pascal',
    explanation: 'Blaise Pascal tạo ra máy tính Pascaline năm 1642.'
  },
  {
    id: 'g8_a_2', topicId: 'g8_theme_a', grade: GradeLevel.GRADE_8, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Thế hệ máy tính thứ nhất sử dụng linh kiện gì?',
    options: ['Đèn điện tử chân không', 'Bóng bán dẫn', 'Mạch tích hợp (IC)', 'Vi xử lý'],
    correctAnswer: 'Đèn điện tử chân không',
    explanation: 'Kích thước rất lớn, tỏa nhiều nhiệt.'
  },
  {
    id: 'g8_a_3', topicId: 'g8_theme_a', grade: GradeLevel.GRADE_8, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Hệ nhị phân dùng các chữ số nào?',
    options: ['0 và 1', '0 đến 9', '0 đến F', '1 và 2'],
    correctAnswer: '0 và 1',
    explanation: 'Binary system.'
  },
  {
    id: 'g8_a_4', topicId: 'g8_theme_a', grade: GradeLevel.GRADE_8, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Chuyển số 5 thập phân sang nhị phân?',
    options: ['101', '110', '100', '111'],
    correctAnswer: '101',
    explanation: '4 + 1 = 100 + 001 = 101.'
  },
  {
    id: 'g8_a_5', topicId: 'g8_theme_a', grade: GradeLevel.GRADE_8, type: QuestionType.ESSAY,
    text: 'Tại sao máy tính ngày càng nhỏ gọn nhưng lại mạnh mẽ hơn?',
    aiPromptContext: 'Nhờ sự phát triển của công nghệ bán dẫn, thu nhỏ bóng bán dẫn (transistor) vào trong các chip IC/Vi xử lý.'
  },

  // =================================================================
  // LỚP 8 - CHỦ ĐỀ C: THÔNG TIN SỐ & ĐẠO ĐỨC
  // =================================================================
  {
    id: 'g8_c_1', topicId: 'g8_theme_c', grade: GradeLevel.GRADE_8, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Tin giả (Fake News) thường có mục đích gì?',
    options: ['Câu view, lừa đảo, gây hoang mang', 'Giúp mọi người hiểu biết', 'Giải trí lành mạnh', 'Học tập'],
    correctAnswer: 'Câu view, lừa đảo, gây hoang mang',
    explanation: 'Thông tin sai lệch gây hậu quả xấu.'
  },
  {
    id: 'g8_c_2', topicId: 'g8_theme_c', grade: GradeLevel.GRADE_8, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Kỹ năng nào quan trọng nhất khi tiếp nhận thông tin trên mạng?',
    options: ['Kiểm chứng nguồn tin', 'Đọc nhanh', 'Chia sẻ ngay', 'Bình luận ngay'],
    correctAnswer: 'Kiểm chứng nguồn tin',
    explanation: 'Phê phán và xác thực thông tin.'
  },
  {
    id: 'g8_c_3', topicId: 'g8_theme_c', grade: GradeLevel.GRADE_8, type: QuestionType.ESSAY,
    text: 'Thế nào là vi phạm bản quyền phần mềm? Hậu quả là gì?',
    aiPromptContext: 'Sao chép, bẻ khóa, sử dụng trái phép phần mềm trả phí. Hậu quả: Bị phạt tiền, máy tính dễ nhiễm virus.'
  },
  
  // =================================================================
  // LỚP 8 - CHỦ ĐỀ F: PYTHON CƠ BẢN
  // =================================================================
  {
    id: 'g8_f_p_1', topicId: 'g8_theme_f_python', grade: GradeLevel.GRADE_8, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Biến trong Python dùng để làm gì?',
    options: ['Lưu trữ giá trị', 'In ra màn hình', 'Dừng chương trình', 'Tạo chú thích'],
    correctAnswer: 'Lưu trữ giá trị',
    explanation: 'Biến là vùng nhớ có tên.'
  },
  {
    id: 'g8_f_p_2', topicId: 'g8_theme_f_python', grade: GradeLevel.GRADE_8, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Kiểu dữ liệu của "Hello" là gì?',
    options: ['str (chuỗi)', 'int (số nguyên)', 'float (số thực)', 'bool (logic)'],
    correctAnswer: 'str (chuỗi)',
    explanation: 'String - Xâu ký tự.'
  },
  {
    id: 'g8_f_p_3', topicId: 'g8_theme_f_python', grade: GradeLevel.GRADE_8, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Phép chia lấy dư trong Python dùng ký hiệu nào?',
    options: ['%', '/', '//', '*'],
    correctAnswer: '%',
    explanation: 'Ví dụ: 5 % 2 = 1.'
  },
  {
    id: 'g8_f_p_4', topicId: 'g8_theme_f_python', grade: GradeLevel.GRADE_8, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Câu lệnh nhập dữ liệu từ bàn phím là?',
    options: ['input()', 'print()', 'scan()', 'read()'],
    correctAnswer: 'input()',
    explanation: 'Hàm input() luôn trả về chuỗi.'
  },
  {
    id: 'g8_f_p_5', topicId: 'g8_theme_f_python', grade: GradeLevel.GRADE_8, type: QuestionType.ESSAY,
    text: 'Viết chương trình Python nhập vào 2 số a, b và in ra tổng của chúng.',
    aiPromptContext: 'a = int(input()); b = int(input()); print(a + b)'
  },
  {
    id: 'g8_f_p_6', topicId: 'g8_theme_f_python', grade: GradeLevel.GRADE_8, type: QuestionType.ESSAY,
    text: 'Giải thích hoạt động của vòng lặp: for i in range(5): print(i)',
    aiPromptContext: 'Biến i chạy từ 0 đến 4 (5 lần), mỗi lần in giá trị i ra màn hình.'
  },

  // =================================================================
  // LỚP 8 - CHỦ ĐỀ F: LIST & BIỂU ĐỒ
  // =================================================================
  {
    id: 'g8_f_l_1', topicId: 'g8_theme_f_list', grade: GradeLevel.GRADE_8, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Để thêm phần tử vào cuối danh sách, dùng lệnh nào?',
    options: ['append()', 'add()', 'insert()', 'push()'],
    correctAnswer: 'append()',
    explanation: 'list.append(x) thêm x vào cuối.'
  },
  {
    id: 'g8_f_l_2', topicId: 'g8_theme_f_list', grade: GradeLevel.GRADE_8, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Làm sao để truy cập phần tử cuối cùng của list A?',
    options: ['A[-1]', 'A[0]', 'A[end]', 'A[last]'],
    correctAnswer: 'A[-1]',
    explanation: 'Chỉ số âm đếm từ cuối lên.'
  },
  {
    id: 'g8_f_l_3', topicId: 'g8_theme_f_list', grade: GradeLevel.GRADE_8, type: QuestionType.ESSAY,
    text: 'Viết code đếm số phần tử chẵn trong danh sách A = [1, 2, 3, 4, 6].',
    aiPromptContext: 'count = 0; for x in A: if x % 2 == 0: count += 1; print(count)'
  },

  // =================================================================
  // LỚP 9 - CHỦ ĐỀ A: CNTT & ĐỜI SỐNG (AI, IoT)
  // =================================================================
  {
    id: 'g9_a_1', topicId: 'g9_theme_a', grade: GradeLevel.GRADE_9, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Trí tuệ nhân tạo (AI) là gì?',
    options: ['Khả năng của máy tính thực hiện các công việc cần trí tuệ con người', 'Một con robot biết đi', 'Phần mềm soạn thảo thông minh', 'Máy tính tốc độ cao'],
    correctAnswer: 'Khả năng của máy tính thực hiện các công việc cần trí tuệ con người',
    explanation: 'Mô phỏng các quá trình suy nghĩ, học tập.'
  },
  {
    id: 'g9_a_2', topicId: 'g9_theme_a', grade: GradeLevel.GRADE_9, type: QuestionType.MULTIPLE_CHOICE,
    text: 'IoT là viết tắt của?',
    options: ['Internet of Things', 'Internet of Technology', 'Input of Time', 'Intelligent of Tool'],
    correctAnswer: 'Internet of Things',
    explanation: 'Vạn vật kết nối Internet.'
  },
  {
    id: 'g9_a_3', topicId: 'g9_theme_a', grade: GradeLevel.GRADE_9, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Tác động tiêu cực của công nghệ số là?',
    options: ['Xâm phạm quyền riêng tư, lừa đảo mạng', 'Tăng năng suất lao động', 'Kết nối toàn cầu', 'Học tập dễ dàng'],
    correctAnswer: 'Xâm phạm quyền riêng tư, lừa đảo mạng',
    explanation: 'Mặt trái của công nghệ.'
  },
  {
    id: 'g9_a_4', topicId: 'g9_theme_a', grade: GradeLevel.GRADE_9, type: QuestionType.ESSAY,
    text: 'Em hãy nêu ví dụ về Nhà thông minh (Smart Home) sử dụng IoT.',
    aiPromptContext: 'Bật đèn bằng giọng nói, tủ lạnh tự đặt hàng, camera giám sát qua điện thoại.'
  },

  // =================================================================
  // LỚP 9 - CHỦ ĐỀ D: LUẬT & NGHỀ NGHIỆP (MỚI)
  // =================================================================
  {
    id: 'g9_d_1', topicId: 'g9_theme_d', grade: GradeLevel.GRADE_9, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Hành vi nào bị nghiêm cấm theo Luật An ninh mạng?',
    options: ['Thông tin sai sự thật, xúc phạm danh dự', 'Bán hàng online', 'Chat với bạn bè', 'Xem phim'],
    correctAnswer: 'Thông tin sai sự thật, xúc phạm danh dự',
    explanation: 'Gây rối loạn trật tự an toàn xã hội.'
  },
  {
    id: 'g9_d_2', topicId: 'g9_theme_d', grade: GradeLevel.GRADE_9, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Nghề nào sau đây thuộc lĩnh vực Tin học?',
    options: ['Lập trình viên, Quản trị mạng', 'Bác sĩ', 'Kiến trúc sư', 'Giáo viên văn'],
    correctAnswer: 'Lập trình viên, Quản trị mạng',
    explanation: 'Các nghề liên quan trực tiếp đến phần mềm, phần cứng.'
  },
  {
    id: 'g9_d_3', topicId: 'g9_theme_d', grade: GradeLevel.GRADE_9, type: QuestionType.ESSAY,
    text: 'Tại sao cần định hướng nghề nghiệp Tin học sớm?',
    aiPromptContext: 'Nhu cầu nhân lực cao, cần thời gian học hỏi công nghệ, đa dạng cơ hội.'
  },

  // =================================================================
  // LỚP 9 - CHỦ ĐỀ E: ĐA PHƯƠNG TIỆN
  // =================================================================
  {
    id: 'g9_e_1', topicId: 'g9_theme_e', grade: GradeLevel.GRADE_9, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Phần mềm nào dùng để biên tập video?',
    options: ['CapCut, Premiere, Camtasia', 'Word, Excel', 'Python, C++', 'Unikey'],
    correctAnswer: 'CapCut, Premiere, Camtasia',
    explanation: 'Công cụ chỉnh sửa phim ảnh.'
  },
  {
    id: 'g9_e_2', topicId: 'g9_theme_e', grade: GradeLevel.GRADE_9, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Khi làm bài trình chiếu, nguyên tắc 6x6 nghĩa là gì?',
    options: ['Không quá 6 dòng/slide, 6 từ/dòng', '6 slide, 6 phút', '6 màu sắc', '6 hình ảnh'],
    correctAnswer: 'Không quá 6 dòng/slide, 6 từ/dòng',
    explanation: 'Giúp slide thoáng, dễ đọc.'
  },
  {
    id: 'g9_e_3', topicId: 'g9_theme_e', grade: GradeLevel.GRADE_9, type: QuestionType.ESSAY,
    text: 'Nêu các bước xuất bản video sau khi biên tập xong.',
    aiPromptContext: 'Chọn Export -> Chọn định dạng (MP4) -> Chọn độ phân giải (1080p) -> Lưu file.'
  },

  // =================================================================
  // LỚP 9 - CHỦ ĐỀ F: LẬP TRÌNH HÀM
  // =================================================================
  {
    id: 'g9_f_1', topicId: 'g9_theme_f', grade: GradeLevel.GRADE_9, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Hàm (Function) giúp ích gì trong lập trình?',
    options: ['Chia nhỏ bài toán, tái sử dụng mã', 'Làm máy chạy nhanh hơn', 'Bảo mật code', 'Tăng dung lượng'],
    correctAnswer: 'Chia nhỏ bài toán, tái sử dụng mã',
    explanation: 'Module hóa chương trình.'
  },
  {
    id: 'g9_f_2', topicId: 'g9_theme_f', grade: GradeLevel.GRADE_9, type: QuestionType.MULTIPLE_CHOICE,
    text: 'Tham số (Parameter) là gì?',
    options: ['Giá trị truyền vào hàm khi gọi', 'Giá trị hàm trả về', 'Tên hàm', 'Lỗi của hàm'],
    correctAnswer: 'Giá trị truyền vào hàm khi gọi',
    explanation: 'Đầu vào của hàm.'
  },
  {
    id: 'g9_f_3', topicId: 'g9_theme_f', grade: GradeLevel.GRADE_9, type: QuestionType.ESSAY,
    text: 'Viết hàm `tinh_dien_tich_hcn(d, r)` trả về diện tích hình chữ nhật.',
    aiPromptContext: 'def tinh_dien_tich_hcn(d, r): return d * r'
  },
  {
    id: 'g9_f_4', topicId: 'g9_theme_f', grade: GradeLevel.GRADE_9, type: QuestionType.ESSAY,
    text: 'Phân biệt biến toàn cục (Global) và biến cục bộ (Local).',
    aiPromptContext: 'Toàn cục: Dùng trong toàn bộ chương trình. Cục bộ: Chỉ dùng trong hàm đó.'
  },
];