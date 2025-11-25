import React, { useState, useRef, useEffect } from 'react';
import { SectionHeader } from '../ContentDisplay';

interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  answer: string;
  explanation?: string;
}

const quizData: QuizQuestion[] = [
    {
        id: 1,
        question: "Đồ thị của hàm số chẵn có tính chất đối xứng nào?",
        options: [
            "Đối xứng qua trục Ox",
            "Đối xứng qua trục Oy",
            "Đối xứng qua gốc tọa độ O",
            "Không có tính đối xứng"
        ],
        answer: "Đối xứng qua trục Oy"
    },
    {
        id: 2,
        question: "Hàm số y = (2x+1)/(x-1) có tiệm cận đứng là đường thẳng nào?",
        options: ["x = 2", "y = 2", "x = 1", "y = 1"],
        answer: "x = 1"
    },
    {
        id: 3,
        question: "Hàm số y = x³ - 3x có bao nhiêu điểm cực trị?",
        options: ["0", "1", "2", "3"],
        answer: "2",
        explanation: "y' = 3x² - 3. y' = 0 có 2 nghiệm phân biệt x = ±1."
    },
    {
        id: 4,
        question: "Nếu y' > 0 trên khoảng (a, b) thì hàm số y = f(x)...",
        options: ["nghịch biến trên (a, b)", "không đổi trên (a, b)", "đồng biến trên (a, b)", "có cực trị trên (a, b)"],
        answer: "đồng biến trên (a, b)"
    },
    {
        id: 5,
        question: "Đồ thị hàm số y = (2x-1)/(x+1) có tiệm cận ngang là đường thẳng nào?",
        options: ["y = -1", "y = 1/2", "y = 2", "x = 2"],
        answer: "y = 2",
        explanation: "Vì lim(x→±∞) y = 2, nên tiệm cận ngang là y=2."
    },
    {
        id: 6,
        question: "Tâm đối xứng của đồ thị hàm số y = (2x-1)/(x+1) có tọa độ là gì?",
        options: ["(1, 2)", "(-1, -1/2)", "(-1, 2)", "(1, -1)"],
        answer: "(-1, 2)",
        explanation: "Tâm đối xứng là giao điểm của hai tiệm cận: TCĐ x=-1 và TCN y=2."
    },
    {
        id: 7,
        question: "Giá trị lớn nhất của hàm số y = x³ - 3x² + 2 trên đoạn [-1, 1] là bao nhiêu?",
        options: ["0", "2", "-2", "1"],
        answer: "2",
        explanation: "Trên [-1, 1], ta tính f(-1)=-2, f(1)=0, và giá trị tại điểm cực đại f(0)=2. Vậy GTLN là 2."
    },
    {
        id: 8,
        question: "Đồ thị hàm số y = x⁴ - 2x² + 1 cắt trục hoành tại bao nhiêu điểm?",
        options: ["1", "2", "3", "4"],
        answer: "2",
        explanation: "y=0 ⇔ x⁴ - 2x² + 1 = 0 ⇔ (x²-1)² = 0 ⇔ x = ±1. Vậy có 2 giao điểm."
    },
    {
        id: 9,
        question: "Từ một tấm bìa hình vuông cạnh 12, cần cắt ở bốn góc bốn hình vuông cạnh bằng bao nhiêu để thể tích hộp thu được là lớn nhất?",
        options: ["1 cm", "2 cm", "3 cm", "4 cm"],
        answer: "2 cm",
        explanation: "Đây là bài toán tối ưu đã giải ở Hồi 6, Dạng 10. Thể tích V(x) = x(12-2x)² đạt GTLN tại x=2."
    },
    {
        id: 10,
        question: "Đồ thị hàm số y = |x³ - 3x² + 2| có bao nhiêu điểm cực trị?",
        options: ["2", "3", "4", "5"],
        answer: "5",
        explanation: "Hàm số gốc y=f(x) có 2 điểm cực trị. Đồ thị y=|f(x)| có thêm 3 điểm cực tiểu tại các giao điểm với trục Ox, tổng cộng là 5 điểm."
    },
    {
        id: 11,
        question: "Tìm tất cả giá trị của m để hàm số y = x³ - 3mx + 1 không có điểm cực trị.",
        options: ["m > 0", "m ≥ 0", "m < 0", "m ≤ 0"],
        answer: "m ≤ 0",
        explanation: "y' = 3x² - 3m. Để hàm số không có cực trị, y' phải không đổi dấu, tức là y'=0 có ≤ 1 nghiệm. Điều này xảy ra khi Δ' của y' ≤ 0 ⇔ m ≤ 0."
    },
    {
        id: 12,
        question: "Tiệm cận xiên của đồ thị hàm số y = (x² - x - 2) / (x - 1) là đường thẳng nào?",
        options: ["y = x", "y = x - 1", "y = x + 1", "y = -x"],
        answer: "y = x",
        explanation: "Thực hiện phép chia đa thức (x² - x - 2) cho (x - 1), ta được y = x - 2/(x-1). Vậy tiệm cận xiên là y=x."
    },
    {
        id: 13,
        question: "Hệ số góc của tiếp tuyến với đồ thị hàm số y = f(x) tại điểm có hoành độ x₀ là gì?",
        options: ["f(x₀)", "f'(x₀)", "f''(x₀)", "x₀"],
        answer: "f'(x₀)",
        explanation: "Định nghĩa của đạo hàm tại một điểm chính là hệ số góc của tiếp tuyến tại điểm đó."
    },
    {
        id: 14,
        question: "Điều kiện cần và đủ để hàm số y = ax³ + bx² + cx + d (a ≠ 0) có hai điểm cực trị là gì?",
        options: [
            "Phương trình y' = 0 có nghiệm kép",
            "Phương trình y' = 0 vô nghiệm",
            "Phương trình y' = 0 có hai nghiệm phân biệt",
            "Phương trình y = 0 có ba nghiệm phân biệt"
        ],
        answer: "Phương trình y' = 0 có hai nghiệm phân biệt",
        explanation: "Hàm số có hai điểm cực trị khi và chỉ khi đạo hàm y' = 3ax² + 2bx + c đổi dấu hai lần, tức là phương trình y'=0 có hai nghiệm phân biệt."
    },
    {
        id: 15,
        question: "Hàm số y = (ax+b)/(cx+d) (với ad-bc ≠ 0) có đặc điểm nào sau đây?",
        options: [
            "Luôn có 1 điểm cực đại và 1 điểm cực tiểu",
            "Không có tiệm cận",
            "Luôn đồng biến hoặc luôn nghịch biến trên từng khoảng xác định",
            "Có trục đối xứng là trục Oy"
        ],
        answer: "Luôn đồng biến hoặc luôn nghịch biến trên từng khoảng xác định",
        explanation: "Đạo hàm y' = (ad-bc)/(cx+d)² có dấu không đổi trên tập xác định. Do đó, hàm số không có cực trị và luôn đơn điệu trên từng khoảng xác định."
    },
    {
        id: 16,
        question: "Cho hàm số y = ax⁴ + bx² + c (a ≠ 0). Hàm số có ba điểm cực trị khi nào?",
        options: ["ab > 0", "ab < 0", "ab = 0", "a > 0 và b > 0"],
        answer: "ab < 0",
        explanation: "y' = 2x(2ax² + b). Để có 3 cực trị, y'=0 phải có 3 nghiệm phân biệt. Điều này xảy ra khi -b/(2a) > 0, tức là ab < 0."
    },
    {
        id: 17,
        question: "Số giao điểm của đồ thị hàm số y = x³ - 3x² + 2 và trục hoành là bao nhiêu?",
        options: ["1", "2", "3", "4"],
        answer: "3",
        explanation: "Phương trình x³ - 3x² + 2 = 0 có một nghiệm x=1. Chia đa thức ta được (x-1)(x²-2x-2)=0. Phương trình x²-2x-2=0 có hai nghiệm phân biệt vì Δ' > 0. Vậy có tổng cộng 3 giao điểm."
    },
    {
        id: 18,
        question: "Tìm khoảng nghịch biến của hàm số y = x⁴ - 2x² + 1.",
        options: ["(-1, 0) và (1, +∞)", "(-∞, -1) và (0, 1)", "(-∞, 0)", "(0, +∞)"],
        answer: "(-∞, -1) và (0, 1)",
        explanation: "y' = 4x³ - 4x = 4x(x²-1). Xét dấu y', ta thấy y' < 0 khi x ∈ (-∞, -1) ∪ (0, 1)."
    },
    {
        id: 19,
        question: "Tìm tất cả các giá trị của m để hàm số y = x⁴ - 2(m+1)x² + m có 3 điểm cực trị.",
        options: ["m > 0", "m < -1", "m > -1", "m = -1"],
        answer: "m > -1",
        explanation: "Đây là hàm trùng phương. Hàm số có 3 điểm cực trị khi và chỉ khi ab < 0. Với a=1 và b=-2(m+1), ta có 1 * [-2(m+1)] < 0 ⇔ m+1 > 0 ⇔ m > -1."
    },
    {
        id: 20,
        question: "Từ đồ thị hàm số y = f(x), đồ thị hàm số y = f(|x|) được suy ra bằng cách nào?",
        options: [
            "Giữ phần đồ thị bên trên Ox, lấy đối xứng phần bên dưới qua Ox.",
            "Giữ phần đồ thị bên phải Oy, lấy đối xứng phần đó qua Oy.",
            "Lấy đối xứng toàn bộ đồ thị qua trục Oy.",
            "Lấy đối xứng toàn bộ đồ thị qua gốc tọa độ O."
        ],
        answer: "Giữ phần đồ thị bên phải Oy, lấy đối xứng phần đó qua Oy.",
        explanation: "Vì f(|x|) là hàm chẵn, ta giữ phần đồ thị ứng với x ≥ 0 (bên phải Oy) rồi lấy đối xứng qua Oy để được phần đồ thị ứng với x < 0."
    },
    {
        id: 21,
        question: "Điểm uốn của đồ thị hàm số y = f(x) là điểm mà tại đó...",
        options: ["Đạo hàm cấp một bằng không", "Đồ thị đổi chiều lồi lõm", "Hàm số đạt giá trị lớn nhất", "Tiếp tuyến song song với trục Ox"],
        answer: "Đồ thị đổi chiều lồi lõm",
        explanation: "Điểm uốn là điểm mà tại đó đạo hàm cấp hai f''(x) đổi dấu, dẫn đến sự thay đổi từ lồi sang lõm hoặc ngược lại trên đồ thị."
    },
    {
        id: 22,
        question: "Tìm tất cả các giá trị của m để hàm số y = (mx+1)/(x+m) đồng biến trên từng khoảng xác định.",
        options: ["m > 1 hoặc m < -1", "m = 1", "-1 < m < 1", "m > 1"],
        answer: "m > 1 hoặc m < -1",
        explanation: "y' = (m²-1)/(x+m)². Để hàm số đồng biến, ta cần y' > 0, tức là m²-1 > 0. Giải bất phương trình ta được m > 1 hoặc m < -1."
    },
    {
        id: 23,
        question: "Dựa vào đồ thị hàm số y = x³ - 3x² + 2, phương trình |x³ - 3x² + 2| = 1 có bao nhiêu nghiệm?",
        options: ["2", "4", "5", "6"],
        answer: "6",
        explanation: "Phương trình tương đương với x³-3x²+2 = 1 hoặc x³-3x²+2 = -1. Dựa vào đồ thị, đường y=1 cắt đồ thị gốc tại 3 điểm, đường y=-1 cũng cắt đồ thị gốc tại 3 điểm. Tổng cộng là 6 nghiệm."
    },
    {
        id: 24,
        question: "Đồ thị hàm số y = (x-1)/(√(x²-4)) có tổng cộng bao nhiêu đường tiệm cận (đứng và ngang)?",
        options: ["1", "2", "3", "4"],
        answer: "4",
        explanation: "Tập xác định: x²-4 > 0 ⇔ x > 2 hoặc x < -2. Có 2 TCĐ là x=2 và x=-2. Khi x→+∞, y→1 (TCN y=1). Khi x→-∞, y→-1 (TCN y=-1). Tổng cộng có 4 đường tiệm cận."
    },
    {
        id: 25,
        question: "Cho hàm số có yCĐ = 2 và yCT = -2. Phương trình f(x) = m có đúng 2 nghiệm phân biệt khi nào?",
        options: ["m > 2", "m < -2", "m = 2 hoặc m = -2", "-2 < m < 2"],
        answer: "m = 2 hoặc m = -2",
        explanation: "Số nghiệm của phương trình là số giao điểm của đồ thị y=f(x) và đường thẳng y=m. Để có đúng 2 nghiệm, đường thẳng y=m phải đi qua điểm cực đại hoặc cực tiểu."
    },
    {
        id: 26,
        question: "Nếu hàm số y=f(x) có f'(x) ≥ 0 với mọi x thuộc K và f'(x)=0 chỉ tại một số hữu hạn điểm thì...",
        options: ["Hàm số nghịch biến trên K", "Hàm số là hàm hằng trên K", "Hàm số đồng biến trên K", "Hàm số có cực trị trên K"],
        answer: "Hàm số đồng biến trên K",
        explanation: "Đây là định lý mở rộng về tính đơn điệu của hàm số. Nếu đạo hàm không âm và chỉ bằng không tại một số hữu hạn điểm thì hàm số vẫn đồng biến."
    },
    {
        id: 27,
        question: "Đồ thị của một hàm số phân thức hữu tỉ có thể có tối đa bao nhiêu tiệm cận đứng?",
        options: ["1", "2", "Vô số", "Bằng bậc của đa thức ở mẫu"],
        answer: "Bằng bậc của đa thức ở mẫu",
        explanation: "Mỗi nghiệm của phương trình mẫu số = 0 mà không phải là nghiệm của tử số có thể là một tiệm cận đứng. Do đó, số tiệm cận đứng không thể vượt quá bậc của đa thức ở mẫu."
    },
    {
        id: 28,
        question: "Tìm giá trị nhỏ nhất của hàm số y = x + 4/x trên khoảng (0, +∞).",
        options: ["2", "4", "-4", "Không tồn tại"],
        answer: "4",
        explanation: "Áp dụng BĐT AM-GM: x + 4/x ≥ 2√(x * 4/x) = 4. Dấu '=' xảy ra khi x = 4/x ⇔ x=2. Hoặc dùng đạo hàm y' = 1 - 4/x². y'=0 ⇔ x=2. Lập BBT ta thấy GTNN là f(2)=4."
    },
    {
        id: 29,
        question: "Đồ thị của hàm số lẻ có tính chất đối xứng nào?",
        options: [
            "Đối xứng qua trục Ox",
            "Đối xứng qua trục Oy",
            "Đối xứng qua gốc tọa độ O",
            "Không có tính đối xứng"
        ],
        answer: "Đối xứng qua gốc tọa độ O",
        explanation: "Theo định nghĩa, nếu f(x) là hàm lẻ thì f(-x) = -f(x). Điều này tương ứng với tính đối xứng qua gốc tọa độ."
    },
    {
        id: 30,
        question: "Đồ thị hàm số y = √(x² + x + 1) - x có tiệm cận ngang là đường thẳng nào?",
        options: ["y = 1", "y = 1/2", "y = 0", "Không có TCN"],
        answer: "y = 1/2",
        explanation: "Ta tính giới hạn khi x→+∞ bằng cách nhân liên hợp: lim [ (x²+x+1 - x²) / (√(x²+x+1) + x) ] = lim [ (x+1) / (x√(1+1/x+1/x²) + x) ] = lim [ (1+1/x) / (√(1+...) + 1) ] = 1/2."
    },
    {
        id: 31,
        question: "Nếu f''(x) > 0 trên khoảng (a, b) thì đồ thị hàm số y=f(x) có đặc điểm gì trên khoảng đó?",
        options: ["Lõm (bề lõm quay lên trên)", "Lồi (bề lõm quay xuống dưới)", "Là một đường thẳng", "Có một điểm cực đại"],
        answer: "Lõm (bề lõm quay lên trên)",
        explanation: "Dấu của đạo hàm cấp hai xác định tính lồi lõm của đồ thị. f''(x) > 0 tương ứng với đồ thị lõm (convex), hay bề lõm quay lên trên."
    },
    {
        id: 32,
        question: "Cho đồ thị của hàm số y = f'(x). Hàm số y = f(x) đạt cực đại tại điểm x₀ khi nào?",
        options: [
            "f'(x₀) = 0 và f'(x) đổi dấu từ dương sang âm khi qua x₀",
            "f'(x₀) = 0 và f'(x) đổi dấu từ âm sang dương khi qua x₀",
            "f'(x) có điểm cực đại tại x₀",
            "f'(x) đi lên tại x₀"
        ],
        answer: "f'(x₀) = 0 và f'(x) đổi dấu từ dương sang âm khi qua x₀",
        explanation: "Hàm số f(x) đạt cực đại khi đạo hàm f'(x) bằng 0 và đổi dấu từ dương (đồng biến) sang âm (nghịch biến)."
    },
    {
        id: 33,
        question: "Đồ thị của hàm số y = f(x) + C được suy ra từ đồ thị hàm số y = f(x) bằng cách nào?",
        options: [
            "Tịnh tiến song song với trục Ox sang phải C đơn vị",
            "Tịnh tiến song song với trục Oy lên trên C đơn vị (nếu C>0)",
            "Lấy đối xứng qua trục Ox",
            "Lấy đối xứng qua gốc tọa độ O"
        ],
        answer: "Tịnh tiến song song với trục Oy lên trên C đơn vị (nếu C>0)",
        explanation: "Phép cộng một hằng số C vào hàm số f(x) tương ứng với việc dịch chuyển toàn bộ đồ thị lên trên (nếu C>0) hoặc xuống dưới (nếu C<0) dọc theo trục Oy."
    },
    {
        id: 34,
        question: "Tìm tất cả các giá trị của m để hàm số y = x³ + 3x² + mx + m đồng biến trên R.",
        options: ["m ≥ 3", "m ≤ 3", "m > 3", "m < 3"],
        answer: "m ≥ 3",
        explanation: "y' = 3x² + 6x + m. Để hàm số đồng biến trên R, y' ≥ 0 với mọi x. Điều này xảy ra khi Δ' của y' ≤ 0 ⇔ 9 - 3m ≤ 0 ⇔ m ≥ 3."
    },
    {
        id: 35,
        question: "Hàm số y = x³ - 3x² + 1 có đồ thị thuộc dạng nào sau đây?",
        options: [
            "Có 1 điểm cực đại và 1 điểm cực tiểu",
            "Không có điểm cực trị",
            "Chỉ có 1 điểm cực đại",
            "Chỉ có 1 điểm cực tiểu"
        ],
        answer: "Có 1 điểm cực đại và 1 điểm cực tiểu",
        explanation: "y' = 3x² - 6x. y' = 0 có hai nghiệm phân biệt x=0 và x=2. Do đó, hàm số có hai điểm cực trị (một cực đại và một cực tiểu)."
    },
    {
        id: 36,
        question: "Số giao điểm của đồ thị hàm số y = (x²-4)/(x-1) và đường thẳng y = x là bao nhiêu?",
        options: ["0", "1", "2", "3"],
        answer: "1",
        explanation: "Phương trình hoành độ giao điểm: (x²-4)/(x-1) = x ⇔ x²-4 = x(x-1) (với x≠1) ⇔ x²-4 = x²-x ⇔ x=4. Vậy có duy nhất 1 giao điểm."
    },
    {
        id: 37,
        question: "Đồ thị hàm số y = (2x+1)/(x²+1) có bao nhiêu đường tiệm cận?",
        options: ["0", "1", "2", "3"],
        answer: "1",
        explanation: "Mẫu số x²+1 luôn dương nên không có tiệm cận đứng. Bậc của tử nhỏ hơn bậc của mẫu nên có một tiệm cận ngang là y=0."
    },
    {
        id: 38,
        question: "Hàm số y = -x³ + 3x² - 2 nghịch biến trên khoảng nào sau đây?",
        options: ["(0, 2)", "(-∞, 0)", "(0, +∞)", "(-1, 1)"],
        answer: "(-∞, 0)",
        explanation: "y' = -3x² + 6x. y' < 0 khi x < 0 hoặc x > 2. Do đó hàm số nghịch biến trên các khoảng (-∞, 0) và (2, +∞)."
    },
    {
        id: 39,
        question: "Tìm tất cả các giá trị của m để phương trình x⁴ - 2x² = m có 4 nghiệm phân biệt.",
        options: ["m > 0", "m < -1", "-1 < m < 0", "m = -1 hoặc m = 0"],
        answer: "-1 < m < 0",
        explanation: "Xét hàm số f(x) = x⁴ - 2x². Hàm số có điểm cực đại là (0, 0) và hai điểm cực tiểu là (±1, -1). Để phương trình có 4 nghiệm phân biệt, đường thẳng y=m phải cắt đồ thị tại 4 điểm, tức là -1 < m < 0."
    },
    {
        id: 40,
        question: "Đồ thị hàm số y = x³ - 3x + 2 và y = x² - x + 2 có bao nhiêu điểm chung?",
        options: ["0", "1", "2", "3"],
        answer: "3",
        explanation: "Xét phương trình hoành độ giao điểm: x³ - 3x + 2 = x² - x + 2 ⇔ x³ - x² - 2x = 0 ⇔ x(x-2)(x+1) = 0. Phương trình có 3 nghiệm phân biệt nên có 3 điểm chung."
    },
    {
        id: 41,
        question: "Đồ thị của hàm số y = f(x - C) (với C > 0) được suy ra từ đồ thị y = f(x) bằng cách nào?",
        options: [
            "Tịnh tiến sang trái C đơn vị",
            "Tịnh tiến sang phải C đơn vị",
            "Tịnh tiến lên trên C đơn vị",
            "Tịnh tiến xuống dưới C đơn vị"
        ],
        answer: "Tịnh tiến sang phải C đơn vị",
        explanation: "Phép biến đổi f(x) → f(x-C) với C>0 là một phép tịnh tiến đồ thị song song với trục Ox sang bên phải C đơn vị."
    },
    {
        id: 42,
        question: "Điều kiện để đường thẳng y = kx + m là tiếp tuyến của đồ thị y = f(x) là gì?",
        options: [
            "Hệ phương trình f(x) = kx+m và f'(x)=k có nghiệm",
            "Phương trình f(x) = kx+m có nghiệm kép",
            "Phương trình f'(x) = k có nghiệm",
            "Phương trình f(x) = kx+m có nghiệm"
        ],
        answer: "Hệ phương trình f(x) = kx+m và f'(x)=k có nghiệm",
        explanation: "Để là tiếp tuyến, đường thẳng và đồ thị phải có điểm chung (f(x)=kx+m) và tại điểm chung đó, hệ số góc phải bằng nhau (f'(x)=k)."
    },
    {
        id: 43,
        question: "Hàm số f(x) liên tục trên [a, b], có đạo hàm trên (a, b) và f(a)=f(b). Định lý Rolle khẳng định điều gì?",
        options: [
            "Tồn tại c ∈ (a, b) sao cho f(c) = 0",
            "Tồn tại c ∈ (a, b) sao cho f'(c) = 0",
            "Hàm số là hàm hằng trên [a, b]",
            "Hàm số đạt cực trị tại x=a và x=b"
        ],
        answer: "Tồn tại c ∈ (a, b) sao cho f'(c) = 0",
        explanation: "Định lý Rolle phát biểu rằng nếu một hàm số có giá trị bằng nhau tại hai đầu của một khoảng thì phải tồn tại ít nhất một điểm bên trong khoảng đó mà tại đó tiếp tuyến nằm ngang (f'(c)=0)."
    },
    {
        id: 44,
        question: "Tổng số đường tiệm cận (đứng, ngang, xiên) của đồ thị hàm số y = (x³ + 1) / (x² - 4) là bao nhiêu?",
        options: ["1", "2", "3", "4"],
        answer: "3",
        explanation: "Mẫu số x²-4=0 có 2 nghiệm x=±2, nên có 2 TCĐ. Bậc tử lớn hơn bậc mẫu 1 đơn vị, nên có 1 TCX (y=x). Không có TCN. Tổng cộng là 2+1=3."
    },
    {
        id: 45,
        question: "Cho hàm số y = f(x) có f'(x₀) = 0 và f''(x₀) < 0. Kết luận nào sau đây là đúng?",
        options: [
            "Hàm số đạt cực tiểu tại x₀",
            "Hàm số đạt cực đại tại x₀",
            "Đồ thị có điểm uốn tại x₀",
            "Hàm số không có cực trị tại x₀"
        ],
        answer: "Hàm số đạt cực đại tại x₀",
        explanation: "Đây là dấu hiệu nhận biết cực trị bằng đạo hàm cấp hai. Nếu f'(x₀) = 0 và f''(x₀) < 0, hàm số đạt cực đại tại điểm x₀."
    },
    {
        id: 46,
        question: "Tìm số giao điểm của đồ thị hàm số y = x³ - 3x² + 2x + 1 và đường thẳng y = x + 1.",
        options: ["0", "1", "2", "3"],
        answer: "3",
        explanation: "Phương trình hoành độ giao điểm là x³ - 3x² + 2x + 1 = x + 1 ⇔ x³ - 3x² + x = 0 ⇔ x(x² - 3x + 1) = 0. Phương trình này có 3 nghiệm phân biệt (x=0 và 2 nghiệm của tam thức bậc hai)."
    },
    {
        id: 47,
        question: "Giá trị lớn nhất của hàm số y = (x-1)/(x+1) trên đoạn [0, 2] là bao nhiêu?",
        options: ["1/3", "-1", "1", "0"],
        answer: "1/3",
        explanation: "Ta có y' = 2/(x+1)² > 0, do đó hàm số đồng biến trên [0, 2]. GTLN đạt được tại x=2, và y(2) = (2-1)/(2+1) = 1/3."
    },
    {
        id: 48,
        question: "Cho hàm số y=f(x) có yCĐ = 2 và yCT = -2. Phương trình f(x) = 1 có bao nhiêu nghiệm?",
        options: ["1", "2", "3", "4"],
        answer: "3",
        explanation: "Vì giá trị m=1 nằm giữa giá trị cực đại (y=2) và giá trị cực tiểu (y=-2), đường thẳng y=1 sẽ cắt đồ thị tại 3 điểm phân biệt."
    },
    {
        id: 49,
        question: "Điểm uốn của đồ thị hàm số y = x³ - 3x² + 2 là điểm nào?",
        options: ["(0, 2)", "(2, -2)", "(1, 0)", "(-1, -2)"],
        answer: "(1, 0)",
        explanation: "Ta có y' = 3x² - 6x và y'' = 6x - 6. Cho y'' = 0 ⇔ x=1. Khi x=1, y=0. Vậy điểm uốn của đồ thị là I(1, 0)."
    },
    {
        id: 50,
        question: "Mục đích chính của việc khảo sát hàm số là gì?",
        options: [
            "Chỉ để tìm các điểm cực trị",
            "Để hiểu rõ và mô tả đầy đủ hành vi, hình dạng của hàm số thông qua đồ thị",
            "Chỉ để tìm các đường tiệm cận",
            "Để giải phương trình f(x) = 0"
        ],
        answer: "Để hiểu rõ và mô tả đầy đủ hành vi, hình dạng của hàm số thông qua đồ thị",
        explanation: "Khảo sát hàm số là một quá trình toàn diện bao gồm tìm tập xác định, xét biến thiên, cực trị, tiệm cận, tính lồi lõm... để có cái nhìn tổng quan và chính xác nhất về hàm số."
    }
];

const SectionQuiz: React.FC = () => {
    const totalQuestions = Array.from({ length: 50 }, (_, i) => i + 1);
    const [currentQuestionId, setCurrentQuestionId] = useState<number | null>(null);
    const [userAnswers, setUserAnswers] = useState<{ [key: number]: string }>({});
    const [selectedOption, setSelectedOption] = useState<string | null>(null);
    const questionContainerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (currentQuestionId !== null && questionContainerRef.current) {
            questionContainerRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }, [currentQuestionId]);
    
    const currentQuestion = quizData.find(q => q.id === currentQuestionId);
    const hasAnswered = currentQuestionId ? userAnswers.hasOwnProperty(currentQuestionId) : false;

    const handleQuestionSelect = (id: number) => {
        setCurrentQuestionId(id);
        setSelectedOption(userAnswers[id] || null);
    };

    const handleAnswerSelect = (option: string) => {
        if (hasAnswered) return;
        setSelectedOption(option);
        setUserAnswers(prev => ({ ...prev, [currentQuestionId!]: option }));
    };

    const getButtonClass = (qId: number) => {
        if (!userAnswers.hasOwnProperty(qId)) {
            return "bg-gray-100 text-gray-600 border-gray-200 hover:bg-blue-100 hover:text-blue-600 hover:border-blue-300";
        }
        const question = quizData.find(q => q.id === qId);
        if (question && userAnswers[qId] === question.answer) {
            return "bg-green-100 text-green-700 border-green-300";
        }
        return "bg-red-100 text-red-700 border-red-300";
    };

    const getOptionClass = (option: string) => {
        if (!hasAnswered) {
             return selectedOption === option
                ? "border-blue-500 bg-blue-50 ring-2 ring-blue-200"
                : "border-gray-300 bg-white hover:bg-gray-50";
        }
        
        const isCorrect = currentQuestion?.answer === option;
        const isSelected = selectedOption === option;

        if (isCorrect) {
            return "border-green-500 bg-green-100 ring-2 ring-green-300 text-green-800";
        }
        if (isSelected && !isCorrect) {
            return "border-red-500 bg-red-100 ring-2 ring-red-300 text-red-800";
        }
        return "border-gray-300 bg-gray-50 text-gray-500";
    }

    const navigateQuestion = (direction: 'next' | 'prev') => {
        if (!currentQuestionId) return;
        const currentIndex = totalQuestions.indexOf(currentQuestionId);
        let nextIndex = direction === 'next' ? currentIndex + 1 : currentIndex - 1;
        
        if (nextIndex >= 0 && nextIndex < quizData.length) {
             handleQuestionSelect(totalQuestions[nextIndex]);
        }
    };

    return (
        <div>
            <SectionHeader title="Vùng thử thách" subtitle="Để đến lúc kiểm tra kiến thức của bạn. Hãy trả lời các câu hỏi sau để xem bạn đã nắm vững bài học đến đâu!" />
            
            <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg border border-gray-200">
                <h3 className="text-xl font-semibold text-center text-gray-700 mb-6">Danh sách câu hỏi</h3>
                <div className="grid grid-cols-5 sm:grid-cols-10 gap-3">
                    {totalQuestions.map((q) => (
                        <button
                            key={q}
                            onClick={() => handleQuestionSelect(q)}
                            disabled={q > quizData.length}
                            className={`aspect-square flex items-center justify-center font-medium rounded-lg border transition-all duration-200
                                ${getButtonClass(q)}
                                ${currentQuestionId === q ? 'ring-2 ring-blue-400' : ''}
                                ${q > quizData.length ? 'bg-gray-50 text-gray-300 cursor-not-allowed' : ''}
                            `}
                        >
                            {q}
                        </button>
                    ))}
                </div>
                
                {currentQuestion && (
                    <div ref={questionContainerRef} className="mt-8 pt-8 border-t border-gray-200">
                        <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                             <p className="text-lg font-semibold text-gray-800 mb-1">Câu {currentQuestion.id}:</p>
                             <p className="text-lg text-gray-800">{currentQuestion.question}</p>
                        </div>
                        <div className="mt-6 space-y-4">
                            {currentQuestion.options.map((option, index) => (
                                <button
                                    key={index}
                                    onClick={() => handleAnswerSelect(option)}
                                    disabled={hasAnswered}
                                    className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-200 flex items-center
                                        ${getOptionClass(option)}
                                        ${!hasAnswered ? 'cursor-pointer' : 'cursor-default'}
                                    `}
                                >
                                    <span className="font-bold mr-3">{String.fromCharCode(65 + index)}.</span>
                                    <span>{option}</span>
                                </button>
                            ))}
                        </div>
                         {hasAnswered && (
                             <div className="mt-6 p-4 rounded-lg bg-yellow-50 border border-yellow-200 text-yellow-800">
                                 <strong>Đáp án đúng: </strong> {currentQuestion.answer}
                                 {currentQuestion.explanation && <p className="mt-2 text-sm">{currentQuestion.explanation}</p>}
                             </div>
                         )}

                         <div className="flex justify-between mt-8">
                             <button 
                                onClick={() => navigateQuestion('prev')} 
                                disabled={!currentQuestionId || currentQuestionId <= 1}
                                className="px-6 py-2 bg-white border border-gray-300 rounded-lg text-gray-700 font-semibold hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                             >
                                 Câu trước
                             </button>
                              <button 
                                onClick={() => navigateQuestion('next')} 
                                disabled={!currentQuestionId || currentQuestionId >= quizData.length}
                                className="px-6 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                             >
                                 Câu tiếp theo
                             </button>
                         </div>

                    </div>
                )}

                {!currentQuestion && (
                    <p className="text-center text-gray-500 mt-8 text-sm">
                        Hãy chọn một câu hỏi để bắt đầu thử thách! (Hiện có sẵn câu 1-{quizData.length})
                    </p>
                )}
            </div>
        </div>
    );
};

export default SectionQuiz;