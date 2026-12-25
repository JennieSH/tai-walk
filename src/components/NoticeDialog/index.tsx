import { useEffect, useRef } from "react";
import { StyledNoticeDialog } from "./styles";

const NoticeDialog = () => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    dialogRef.current?.showModal();
  }, []);

  const closeDialog = () => dialogRef.current?.close();

  return (
    <StyledNoticeDialog
      ref={dialogRef}
      aria-labelledby="notice-title"
      aria-describedby="notice-description"
      // 內容由 .notice-content 填滿，點到 dialog 本身即為點擊背景遮罩
      onClick={e => e.target === e.currentTarget && closeDialog()}
    >
      <div className="notice-content">
        <h2 id="notice-title">本網站已停止更新</h2>
        <p id="notice-description">
          由於資料來源 PTX API 已終止服務，目前無法顯示景點、活動與美食資訊。您仍可繼續瀏覽頁面。
        </p>
        <button type="button" onClick={closeDialog}>
          我知道了
        </button>
      </div>
    </StyledNoticeDialog>
  );
};

export default NoticeDialog;
