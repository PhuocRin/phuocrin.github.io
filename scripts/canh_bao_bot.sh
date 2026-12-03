#!/usr/bin/env bash
# Cảnh báo bot qua GitHub issue (GitHub gửi email cho chủ repo nhờ @PhuocRin).
# Cách dùng:
#   canh_bao_bot.sh loi "<tên bot>"            -> bot vừa chạy lỗi: mở issue (nếu chưa có)
#   canh_bao_bot.sh on  "<tên bot>"            -> bot chạy lại bình thường: đóng issue lỗi đang mở
#   canh_bao_bot.sh canh <workflow.yml> <giờ chạy bù> <giờ báo> "<tên bot>"
#       -> bot kia quá <giờ chạy bù> chưa chạy thành công thì tự bấm chạy nó (GitHub hay bỏ lịch);
#          quá <giờ báo> mới mở issue gửi mail cho Phước
#
# Lưu ý (sửa 03/12/2026): KHÔNG dùng `?status=success` của API runs và `gh issue list --search`.
# Hai cách đó đi qua chỉ mục tìm kiếm của GitHub, trễ cả tiếng. Đêm 02/12 bot đọc số cũ nên tưởng
# bot kia chưa chạy, hai bot bấm chạy nhau liên tục và mở 22 issue trùng (22 mail mở + 22 mail đóng).
# Giờ đọc thẳng danh sách run / issue mới nhất rồi lọc bằng jq.
set -u
REPO="${GITHUB_REPOSITORY}"
LABEL="bot-loi"
RUN_URL="${GITHUB_SERVER_URL:-https://github.com}/${REPO}/actions/runs/${GITHUB_RUN_ID:-}"
gh label create "$LABEL" --repo "$REPO" --color d93f0b --description "Bot của web gặp vấn đề" --force >/dev/null 2>&1 || true

# Số các issue nhãn bot-loi đang mở có tiêu đề bắt đầu bằng $1
open_numbers() {
  gh api "repos/$REPO/issues?labels=$LABEL&state=open&per_page=100" \
    | jq -r --arg t "$1" '.[] | select(.title | startswith($t)) | .number'
}

open_issue() { # $1 tiêu đề, $2 nội dung
  if [ -n "$(open_numbers "$1")" ]; then
    echo "Đã có issue đang mở: $1"; return 0
  fi
  printf '%s\n\n@PhuocRin\n' "$2" | gh issue create --repo "$REPO" --title "$1" --label "$LABEL" --body-file -
}

close_issues() { # $1 đầu tiêu đề, $2 lời nhắn khi đóng
  for n in $(open_numbers "$1"); do
    gh issue close "$n" --repo "$REPO" --comment "$2"
  done
}

case "${1:-}" in
  loi)
    open_issue "Bot $2 bị lỗi" "Lần chạy gần nhất của bot $2 bị lỗi, nên trang web có thể chưa được cập nhật.

Xem chi tiết: $RUN_URL

Ní nhắn Claude kèm link trên để xem và sửa. Bot vẫn tự chạy lại theo lịch, chạy được là mục này tự đóng."
    ;;
  on)
    close_issues "Bot $2 bị lỗi" "Bot $2 đã chạy lại bình thường: $RUN_URL"
    ;;
  canh)
    wf="$2"; bu="$3"; bao="$4"; ten="$5"
    runs=$(gh api "repos/$REPO/actions/workflows/$wf/runs?per_page=50") || { echo "Không đọc được danh sách run"; exit 0; }
    now=$(date -u +%s)
    last=$(jq -r '[.workflow_runs[] | select(.conclusion=="success")][0].updated_at // empty' <<<"$runs")
    newest=$(jq -r '.workflow_runs[0].created_at // empty' <<<"$runs")
    dang=$(jq '[.workflow_runs[] | select(.status!="completed")] | length' <<<"$runs")
    if [ -z "$last" ]; then echo "Không thấy lần chạy thành công nào gần đây"; age=999
    else age=$(( ( now - $(date -u -d "$last" +%s) ) / 3600 )); fi
    moi=$(( ( now - $(date -u -d "${newest:-1970-01-01T00:00:00Z}" +%s) ) / 60 ))
    echo "Bot $ten chạy thành công lần cuối $age giờ trước; lần chạy mới nhất bắt đầu $moi phút trước"
    if [ "$age" -ge "$bu" ]; then
      if [ "$dang" != "0" ]; then
        echo "Bot $ten đang chạy hoặc đang chờ, không bấm thêm"
      elif [ "$moi" -lt 60 ]; then
        echo "Bot $ten vừa chạy trong 60 phút qua, không bấm thêm (chống hai bot bấm nhau liên tục)"
      else
        gh workflow run "$wf" --repo "$REPO" --ref main && echo "Đã bấm chạy bù bot $ten"
      fi
    fi
    if [ "$age" -ge "$bao" ]; then
      open_issue "Bot $ten ngưng chạy" "Bot $ten đã $age giờ chưa chạy thành công lần nào (lần cuối: ${last:-không rõ} UTC), dù bot kia đã tự bấm chạy bù. Trang web có thể đang hiện dữ liệu cũ.

Xem các lần chạy: ${GITHUB_SERVER_URL:-https://github.com}/$REPO/actions/workflows/$wf

Ní nhắn Claude kèm link trên để xem và sửa."
    else
      # chạy lại được rồi thì đóng issue "ngưng chạy" cũ nếu còn
      close_issues "Bot $ten ngưng chạy" "Bot $ten đã chạy lại (lần cuối $age giờ trước)."
    fi
    ;;
esac
