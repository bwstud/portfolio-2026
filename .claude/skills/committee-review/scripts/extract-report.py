# Pull a panel agent's final report out of its JSONL transcript (the task's output file) into a markdown file.
# Usage: python3 -I extract-report.py <agent-output.jsonl> <out.md>
import json, sys
last = None
for line in open(sys.argv[1]):
    try: d = json.loads(line)
    except Exception: continue
    m = d.get('message', {})
    if m.get('role') != 'assistant' or not isinstance(m.get('content'), list): continue
    for x in m['content']:
        if x.get('type') == 'tool_use' and 'Handback' in x.get('name', ''):
            i = x['input']; last = i.get('message') or i.get('report') or last
        elif x.get('type') == 'text' and len(x['text']) > 3000:
            last = x['text']
if not last: sys.exit('no report found')
open(sys.argv[2], 'w').write(last.rstrip() + '\n'); print(len(last), last[:60].replace('\n', ' '))
