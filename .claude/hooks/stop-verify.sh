#!/bin/bash
# ============================================================
# Claude Code Stop Hook - 支付验收 / 质量门禁
# ============================================================
# 规则：如果本轮改了代码/配置/文档，但没有验证说明，则阻止停止
# 验证包括：测试、lint、typecheck、功能验证、TODO检查
# ============================================================

# 使用 Python 解析 JSON（Windows Git Bash 环境：python3 是 Store 跳转桩，用 python 管道传 stdin）
exec python -c '
import json, os, re, sys, subprocess

input_data = json.loads(sys.stdin.read())

stop_active = input_data.get("stop_hook_active", False)
last_msg = input_data.get("last_assistant_message", "")
cwd = input_data.get("cwd", ".")
transcript_path = input_data.get("transcript_path", "")
session_id = input_data.get("session_id", "unknown")

# 兼容 Windows：如果 JSON 中的 cwd 因编码问题不可用，回退到 os.getcwd()
if not os.path.isdir(cwd):
    cwd = os.getcwd()
    print(f"[stop-verify] cwd 不可用，回退到: {cwd}", file=sys.stderr)

# --- 防止无限循环 ---
if stop_active is True:
    print("[stop-verify] stop_hook_active=true, 直接放行", file=sys.stderr)
    sys.exit(0)

has_changes = False

# --- 方法1: Git 检测 ---
try:
    is_git = subprocess.run(
        ["git", "rev-parse", "--git-dir"],
        cwd=cwd, capture_output=True, text=True
    ).returncode == 0

    if is_git:
        r = subprocess.run(["git", "diff", "--quiet"], cwd=cwd, capture_output=True)
        if r.returncode != 0:
            has_changes = True
            print("[stop-verify] Git: 检测到工作区变更", file=sys.stderr)

        r = subprocess.run(["git", "diff", "--cached", "--quiet"], cwd=cwd, capture_output=True)
        if r.returncode != 0:
            has_changes = True
            print("[stop-verify] Git: 检测到暂存区变更", file=sys.stderr)

        r = subprocess.run(
            ["git", "ls-files", "--others", "--exclude-standard"],
            cwd=cwd, capture_output=True, text=True
        )
        if r.stdout.strip():
            has_changes = True
            print("[stop-verify] Git: 检测到未跟踪文件", file=sys.stderr)
except Exception as e:
    print(f"[stop-verify] Git 检测出错: {e}", file=sys.stderr)

# --- 方法2: Transcript 检测 ---
if not has_changes and transcript_path and os.path.isfile(transcript_path):
    try:
        write_count = 0
        with open(transcript_path, "r", encoding="utf-8", errors="ignore") as f:
            for line in f:
                if re.search(r"\"tool\"\s*:\s*\"(Write|Edit|NotebookEdit)\"", line):
                    write_count += 1
        if write_count > 0:
            has_changes = True
            print(f"[stop-verify] Transcript: 检测到 {write_count} 次文件操作", file=sys.stderr)
    except Exception as e:
        print(f"[stop-verify] Transcript 检测出错: {e}", file=sys.stderr)

# --- 方法3: 文件时间戳检测 ---
if not has_changes:
    try:
        import time
        cutoff = time.time() - 600
        recent = []
        for root, dirs, files in os.walk(cwd):
            dirs[:] = [d for d in dirs if d not in (".git", "node_modules", ".claude", "__pycache__", ".venv", "venv")]
            for f in files:
                fp = os.path.join(root, f)
                try:
                    if os.path.getmtime(fp) > cutoff:
                        recent.append(fp)
                        if len(recent) >= 5:
                            break
                except OSError:
                    pass
            if len(recent) >= 5:
                break
        if recent:
            has_changes = True
            print("[stop-verify] 文件时间戳: 检测到最近修改的文件", file=sys.stderr)
    except Exception as e:
        print(f"[stop-verify] 时间戳检测出错: {e}", file=sys.stderr)

# --- 无变更，放行 ---
if not has_changes:
    print("[stop-verify] 未检测到文件变更，放行", file=sys.stderr)
    sys.exit(0)

# --- 检测验证证据 ---
verify_patterns = [
    # 测试相关
    r"test(s|ing|ed)?\s*(pass|ok|success|通过|完成|成功|正常|绿色|green|all.*good)",
    r"测试\s*(通过|完成|成功|OK|正常|无.*失败|全部)",
    r"全部.*测试.*(通过|OK|成功)",
    r"all\s+tests?\s+(pass|ok|green|succeed)",
    r"ran\s+\d+\s+tests?",
    r"\d+\s+tests?\s+(pass|ran)",
    r"no\s+(failing|failed|broken)\s+tests?",
    r"test\s+suite\s+(pass|ok|success)",
    r"运行.*测试", r"已.*运行.*测试", r"执行.*测试",
    r"\d+/\d+\s+tests?\s+(pass|ok)",

    # Lint 相关
    r"lint(ing)?\s*(pass|ok|success|clean|通过|完成|无|clear|no.*error)",
    r"格式检查\s*(通过|完成|无|OK)",
    r"eslint.*(pass|ok|no.*(error|warning))",
    r"prettier.*(ok|done|formatted)",
    r"no\s+lint(ing)?\s+(error|warning|issue)s?",
    r"code\s+style\s+(check|pass|ok)",
    r"代码规范.*(通过|完成|OK)",
    r"ruff\s+(check|pass|ok)",
    r"flake8.*(pass|ok|no.*issue)",

    # Typecheck 相关
    r"type\s?-?check\s*(pass|ok|success|通过|成功|完成|no.*error)",
    r"类型检查\s*(通过|成功|完成|OK|无.*错误)",
    r"tsc\s*(-.*)?\s*(pass|ok|noEmit|成功)",
    r"mypy.*(pass|ok|success|no.*issue)",
    r"pyright.*(pass|ok)",
    r"no\s+type\s+(error|issue|problem)s?",
    r"strict.*mode.*(pass|ok)",
    r"类型.*(正确|无误|通过)",

    # 功能验证相关
    r"功能验证\s*(通过|完成|OK|成功|正常|无误)",
    r"functional\s*(verify|test|check).*(pass|ok|完成|通过|成功)",
    r"manually\s*(test(ed)?|verify|verified|check(ed)?)",
    r"手动\s*(测试|验证|检查).*(通过|OK|完成|正常)",
    r"verified\s*(that\s*)?(it\s*)?(work(s|ed)?|function(s|ed)?|correct(ly)?)",
    r"验证.*(通过|完成|OK|成功|正常)",
    r"behavior\s*(is\s*)?(correct|expected|as\s*expected)",
    r"works?\s*(correctly|as\s*expected|fine|properly)",
    r"确认.*(正常|OK|无误|通过)",
    r"behavio(u)?r.*(confirmed|verified|checked)",

    # TODO 检查相关
    r"TODO\s*(check|检查|done|完成|clear|清理|review|已|处理|更新|resolve)",
    r"待办\s*(检查|完成|清理|已|done)",
    r"no\s+TODO(s)?\s*(left|remain|found|to.*do)",
    r"无\s*(遗留|剩余|待办|TODO)",
    r"遗留.*TODO.*(无|0|已|清理)",
    r"TODO.*(清(单|理)|跟踪|追踪)",
    r"all\s+TODOs?\s*(addressed|resolved|cleared|done)",

    # 构建/编译
    r"build\s*(pass|ok|success|succeed|通过|成功|完成)",
    r"compile\s*(pass|ok|success|succeed|通过|成功)",
    r"编译\s*(通过|成功|完成|OK)",
    r"构建\s*(通过|成功|完成|OK)",

    # 通用验证声明
    r"all\s+(checks?|verifications?)\s+(pass|ok|green|通过|完成)",
    r"no\s+(error|issue|problem|bug|regression)s?\s*(found|detected|remaining)",
    r"code\s+review\s*(done|complete|pass|OK|通过|完成)",
    r"review(ed)?\s*(complete|done|finish|OK|通过)",
    r"everything\s+(looks|is|works?)\s*(good|fine|ok|correct)",
    r"ready\s+(to|for)\s+(merge|deploy|ship|submit|commit)",
    r"changes?\s*(look|are|is)\s*(good|fine|ok|ready|safe)",
    r"验证\s*(全部|均已|已)?\s*(通过|完成|OK|完毕|结束)",
    r"所有\s*(检查|验证|测试)\s*(通过|完成|OK)",
    r"质量\s*(检查|验证|门禁).*(通过|OK|完成)",
]

found_verify = False
for pat in verify_patterns:
    if re.search(pat, last_msg, re.IGNORECASE):
        found_verify = True
        print(f"[stop-verify] 检测到验证证据: 匹配模式 \"{pat}\"", file=sys.stderr)
        break

if found_verify:
    print("[stop-verify] 验证已完成，放行", file=sys.stderr)
    sys.exit(0)

# --- 阻止停止 ---
print(json.dumps({
    "decision": "block",
    "reason": (
        "⚠️ 本轮修改了代码/配置/文档文件，但未在回复中说明验证结果。"
        "请完成以下验证并报告结果：\n\n"
        "1. **测试** — 运行相关测试并报告结果（通过/失败数量）\n"
        "2. **Lint / Typecheck** — 检查代码规范和类型是否正确\n"
        "3. **功能验证** — 确认改动行为符合预期（手动测试或自动化均可）\n"
        "4. **TODO 检查** — 清理或跟踪遗留的 TODO 项\n\n"
        "完成后在回复中说明各项验证结果（如\"测试全部通过\"、\"lint无错误\"等），即可正常结束。"
    ),
    "systemMessage": (
        "🔒 [支付验收] 检测到未验证的代码变更。"
        "请完成测试、lint、typecheck、功能验证和TODO检查，并在回复中报告结果。"
    )
}, ensure_ascii=False))

print("[stop-verify] 未找到验证证据，阻止停止", file=sys.stderr)
'
