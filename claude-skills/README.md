# Claude Code skills cho lập trình

Các skill code mình dùng nhiều nhất, chép từ bộ skill cá nhân, kèm các skill mà chúng gọi tới.

**Dùng nhiều nhất**

| Skill | Dùng khi |
|---|---|
| `codex-impl-review` | Soát thay đổi chưa commit với Codex trước khi commit |
| `codex-commit-review` | Soát các commit trước khi push |
| `codex-plan-review` | Phản biện kế hoạch trước khi code |
| `codex-pr-review` | Soát PR/MR trước khi merge |
| `codex-security-review` | Soát bảo mật (OWASP Top 10, CWE) |
| `codex-think-about` | Tranh luận một câu hỏi kỹ thuật với Codex |
| `codex-codebase-review` | Soát cả codebase lớn theo từng module |
| `codex-pair-dev` | Làm một task code từ đầu tới commit cùng Codex |
| `safe-deploy` | Deploy production an toàn, kiểm tra sau deploy |
| `prisma-migration-safety` | Kiểm migration Prisma trước khi merge/deploy |
| `ui-ux-review` | Duyệt UI/UX trên app thật trước khi merge |
| `long-session` | Giữ phiên làm việc dài không trôi ngữ cảnh |
| `ponytail-debt` | Liệt kê các chỗ làm tạm (`shortcut:`) còn nợ |

**Được các skill trên gọi tới**

| Skill | Gọi từ |
|---|---|
| `dev-workflow`, `clean-code` | `codex-pair-dev`, `long-session` |
| `strategic-compact` | `long-session` |
| `baseline-ui`, `fixing-accessibility`, `fixing-metadata`, `ui-ux-pro-max` | `ui-ux-review` |
| `nextjs-server-action-security` | `clean-code` |
| `vibesec` | `nextjs-server-action-security` |

`codex-review/` là phần chạy chung cho các skill `codex-*`, không phải skill riêng.

Một số chỗ nhắc tới skill ngoài bộ này: `code-review`, `simplify` (có sẵn trong Claude Code),
`karpathy-guidelines` (plugin andrej-karpathy-skills), `using-git-worktrees` (plugin superpowers).
Thiếu chúng thì skill vẫn chạy, chỉ bỏ qua bước đó.

## Cài

Chép từng skill vào thư mục skill của Claude Code. Lệnh này chỉ thêm hoặc ghi đè các skill trong bộ,
không đụng tới skill khác đã có trên máy:

```bash
mkdir -p ~/.claude/skills
cp -r claude-skills/*/ ~/.claude/skills/
```

Đã cài bản cũ của repo này (có cả skill marketing, phòng ban, `_bootstrap`…)? Các skill đó không tự mất;
xoá tay những thư mục không còn trong `claude-skills/` nếu không dùng nữa.

## Khi đồng bộ từ bộ skill gốc

Bản này khác bản gốc ở vài chỗ. Chép đè từ bản gốc thì phải làm lại:

- Bỏ tên dự án, khách hàng, hệ thống nội bộ; ví dụ nghiệp vụ đổi sang ví dụ chung.
- Stack riêng (Tailwind/shadcn/Radix, Prisma, SSE) ghi là mặc định hoặc ví dụ, không phải luật.
- `ui-ux-pro-max`: lệnh `search.py` dùng đường dẫn `~/.claude/skills/ui-ux-pro-max/scripts/`.
- `codex-review/tests/progress-lock.test.mjs`: chỉ giữ 2 test không cần skill ngoài bộ.
- `strategic-compact`, `clean-code`: ghi rõ không kèm hook.
- Comment trong `codex-review/scripts/` không nhắc hệ thống nội bộ; `ponytail-debt/NOTICE` dòng 1.

Soát lại trước khi đẩy: grep tên dự án, tên công ty, tên máy chủ và đường dẫn nội bộ trong `claude-skills`.

Các skill `codex-*` cần [Codex CLI](https://github.com/openai/codex) đã đăng nhập (`codex login`) và Node.js.
