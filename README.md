# Football Intelligence V1
Chuyển đổi từ NBA Intelligence V7, giữ giao diện Matchday và cache AI. Không chứa lịch sử Git hoặc khóa bí mật.

## Deploy
1. Tạo repository GitHub `football-intelligence` riêng. Giải nén ZIP vào thư mục mới.
2. Import repo vào Vercel, Framework Preset: Other, không cần build command.
3. Settings > Environment Variables: GEMINI_API_KEY, GEMINI_MODEL (model khả dụng trong project mới), AI_ACCESS_CODE. Redeploy. Không cần cấu hình Gemini để xem dữ liệu ESPN.
4. Local: `npm run dev` (Vercel CLI cần đăng nhập và liên kết project).

```sh
git init
git add .
git commit -m "Football Intelligence V1"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/football-intelligence.git
git push -u origin main
```

## Chức năng và giới hạn
- Bộ lọc 9 giải, lịch đấu theo giờ VN, tỷ số, logo, dark/light, link trận/đội/cầu thủ.
- 10 trận gần nhất trong lịch giải và mùa mà ESPN trả về, W/D/L, lịch 7/14 ngày. Không đảm bảo lịch toàn bộ các giải hoặc đủ 10 trận. Đối đầu chỉ trong phạm vi đã tải.
- Match stats và đội hình từ ESPN nếu có; sơ đồ minh họa theo formation và thứ tự danh sách, không phải tọa độ chính thức. Player Game Log, roster, injuries phụ thuộc API; dữ liệu thiếu không phải 0.
- Bảng xếp hạng hiện liên kết ESPN, chưa có trang nội bộ. Chưa có API dự phòng ngoài ESPN, tin tức tổng hợp, xG riêng, hoặc xác nhận chấn thương/treo giò từ nguồn thứ hai.
- AI chỉ chạy khi yêu cầu, cache LocalStorage theo giải và trận, giữ kết quả cũ nếu lỗi; không đồng bộ thiết bị. Model dự phòng kế thừa từ NBA và chưa xác minh khả dụng trong project mới. Dùng đúng hạn mức dịch vụ; không bật billing nếu muốn miễn phí.
- Endpoint ESPN không chính thức, có thể thay đổi. Kiểm tra cú pháp JS đã qua, chưa kiểm thử live ESPN/Gemini/Vercel vì môi trường không kết nối trực tiếp.
