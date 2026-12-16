"""Build one JST edition in a separate, disposable feed checkout."""
import json
import os
import sys
from datetime import datetime
from pathlib import Path
from urllib.request import Request, urlopen
from zoneinfo import ZoneInfo

MODEL = "gpt-5.4-mini"
SCHEMA = {
    "type": "object", "additionalProperties": False,
    "properties": {
        "title": {"type": "string"}, "description": {"type": "string"},
        "scenes": {"type": "array", "items": {"type": "string"}}
    },
    "required": ["title", "description", "scenes"]
}


def generate(recent_titles):
    prompt = ("あ箱書店 一号店で公開する全年齢向けのオリジナル短編を日本語で書く。"
              "題名は32文字以内、紹介は120文字以内。1タップ1場面、各120文字以内の"
              "8〜12場面。音なしで楽しめ、最後の一行で完結する。本文はプレーンテキスト。"
              "既刊と違う題名・舞台・結末にする。最近の既刊は " +
              json.dumps(recent_titles, ensure_ascii=False))
    payload = {"model": MODEL, "input": prompt, "store": False,
               "reasoning": {"effort": "low"}, "max_output_tokens": 3200,
               "text": {"format": {"type": "json_schema", "name": "book",
                                   "strict": True, "schema": SCHEMA}}}
    key = os.environ.get("OPENAI_API_KEY")
    if not key:
        raise ValueError("GitHub Actions Secret OPENAI_API_KEY を設定してください。")
    request = Request("https://api.openai.com/v1/responses",
                      data=json.dumps(payload).encode(),
                      headers={"Authorization": "Bearer " + key, "Content-Type": "application/json"})
    with urlopen(request, timeout=150) as response:
        data = json.load(response)
    if data.get("status") != "completed":
        raise ValueError("原稿が未完成のため配本を中止しました。")
    content = [part for msg in data["output"] if msg["type"] == "message" for part in msg["content"]]
    if any(part["type"] == "refusal" for part in content):
        raise ValueError("原稿が生成されませんでした。")
    return json.loads("".join(part["text"] for part in content if part["type"] == "output_text"))


def plain(value, limit):
    if not isinstance(value, str) or not 1 <= len(value.strip()) <= limit or any(c in value for c in "<>"):
        raise ValueError("原稿に空欄、文字数超過またはマークアップがあります。")
    return value.strip()


def write_json(path, value):
    path.write_text(json.dumps(value, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def edition(folder, day, author=generate):
    catalogue = folder / "catalog.json"
    rows = json.loads(catalogue.read_text(encoding="utf-8")) if catalogue.exists() else []
    book_id = "daily-" + day.isoformat()
    path = folder / "books" / (book_id + ".scene")
    if any(row["id"] == book_id for row in rows):
        if not path.is_file():
            raise ValueError("既刊の本文がありません。")
        return False
    if path.exists():
        raise ValueError("同じ日の未登録ファイルがあります。")
    titles = [row["title"] for row in rows] + ["返却口の向こう"]
    draft = author(titles[:20])
    title = plain(draft["title"], 32)
    description = plain(draft["description"], 120)
    scenes = draft["scenes"]
    if title in titles or not isinstance(scenes, list) or not 8 <= len(scenes) <= 12:
        raise ValueError("題名の重複または場面数の不一致があります。")
    meta = dict(title=title, author="作者GPT", description=description)
    scene = dict(format="scene-format", version="1.0", theme="cinema", language="ja", **meta,
                 scenes=[dict(id=f"scene-{i:03}", type="text", language="ja", text=plain(line, 120),
                              presentation={"display": "stack"}) for i, line in enumerate(scenes, 1)],
                 ending={"links": [{"label": "AI実験棚へ戻る", "url": "./bookstore/ai-shelf/"}]})
    path.parent.mkdir(exist_ok=True)
    write_json(path, scene)
    write_json(catalogue, [dict(id=book_id, **meta), *rows])
    return True


if __name__ == "__main__":
    print("配本準備完了" if edition(Path(sys.argv[1]), datetime.now(ZoneInfo("Asia/Tokyo")).date())
          else "本日分は配本済みです。")
