# Meta Pixel cho Hẻm Nhà Living

Container `GTM-PWBH3VCF` · Pixel `2674250829756578`

Trong workspace GTM, kiểm tra Tags và phiên bản đang publish để tìm tag Meta/Facebook hiện có. Dùng một tag base cho Pixel này.

## Custom HTML — Meta Pixel Base

Trigger **Initialization – All Pages**, tùy chọn **Once per page**.

```html
<!-- Facebook Pixel Code -->
<script>!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq.disablePushState = true;
fbq('init', '2674250829756578');
fbq('track', 'PageView');
</script>
<!-- End Facebook Pixel Code -->
```

GTM cần JavaScript để chạy Custom HTML. Fallback ảnh `noscript` không thể chạy qua tag này.

## Custom HTML — Meta Pixel PageView điều hướng nội bộ

Trigger **Custom Event** khớp chính xác `meta_page_view`, tùy chọn **Once per event**. Website đẩy sự kiện khi pathname đổi. Base tag ghi lượt tải đầu tiên.

```html
<script>
window.fbq('trackSingle', '2674250829756578', 'PageView');
</script>
```

## Custom HTML — Meta Pixel Lead

Trigger **Custom Event** khớp chính xác `meta_lead`, tùy chọn **Once per event**. Form Early Bird và form yêu cầu đặt phòng đẩy sự kiện sau khi nhận JSON chứa `status: "success"` từ máy chủ.

```html
<script>
window.fbq('trackSingle', '2674250829756578', 'Lead');
</script>
```

## Kiểm tra trước khi publish

- Trong GTM Preview, tải trang chủ và landing VI/EN. Base tag chạy một lần mỗi lần tải. Đi sang trang khác qua menu để kiểm tra thêm một `PageView`. Đổi mục trong cùng trang không tạo lượt xem mới.
- Gửi từng form qua endpoint kiểm thử. Kiểm tra một `Lead` khi API xác nhận và không có `Lead` khi lưu tạm hoặc API báo lỗi.
- Dùng [Meta Ads Data Advisor (Meta Pixel Helper)](https://chromewebstore.google.com/detail/meta-ads-data-advisor/fdgfkebogiimcoedlicjlajpkdmockpc?hl=en) đối chiếu ID và số lần bắn. Sau khi publish, kiểm tra **Test events** và trạng thái nguồn dữ liệu trong [Meta Events Manager](https://eventsmanager.facebook.com/).
