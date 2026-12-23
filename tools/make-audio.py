"""Creates any missing voice clips in public/audio. Needs: pip install edge-tts. Usage: node tools/list-audio.mjs > list.json; python tools/make-audio.py list.json"""
import asyncio, json, os, sys, edge_tts
OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "public", "audio")
VOICE = {"f": "zh-CN-XiaoxiaoNeural", "m": "zh-CN-YunxiNeural"}
async def main():
    os.makedirs(OUT, exist_ok=True); sem = asyncio.Semaphore(8); fail = []
    todo = [a for a in json.load(open(sys.argv[1], encoding="utf8")) if not os.path.exists(f"{OUT}/{a['key']}.mp3")]
    async def one(a):
        async with sem:
            path = f"{OUT}/{a['key']}.mp3"
            for i in range(4):
                try:
                    await edge_tts.Communicate(a["text"], VOICE[a["voice"]], rate="-8%").save(path + ".part"); os.replace(path + ".part", path); return
                except Exception as e:
                    err = e; await asyncio.sleep(1.5 * (i + 1))
            fail.append((a["text"], str(err)))
    await asyncio.gather(*map(one, todo)); print("made", len(todo) - len(fail), "failed", fail)
asyncio.run(main())
