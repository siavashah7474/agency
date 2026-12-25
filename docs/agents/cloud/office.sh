# Helpers for Webimot's agents in the cloud. Use: ME=<agent id>; . docs/agents/cloud/office.sh
# The cloud environment adds the office token to requests to webimot.com by itself: never look for it,
# print it or add an Authorization header. On a Mac, use scripts/office-*.mjs instead.
_OFFICE="${OFFICE:-https://webimot.com}/api/office"
_post(){ curl -sS --fail-with-body -H 'content-type: application/json' --data-binary @- "$_OFFICE/$1"; echo; }

inbox(){ curl -sS -w '\n%{http_code}\n' "$_OFFICE/inbox?agent=$ME"; }                 # tasks, chat, paused
answers(){ curl -sS --fail-with-body "$_OFFICE/answers?agent=$ME"; echo; }              # Sia's answers to your questions
searches(){ curl -sS --fail-with-body "$_OFFICE/search-queries"; echo; }                # real Google searches
day(){ curl -sS --fail-with-body "$_OFFICE/day${1:+?date=$1}"; echo; }                  # what the team reported that day
# report '{"type":"task_started","message":"...","task":{"title":"...","status":"in_progress"}}'   (gives the taskId)
report(){ printf '%s' "$1" | python3 -c 'import json,sys;d=json.load(sys.stdin);d["agent"]=sys.argv[1];d["message"]=d["message"][:480];print(json.dumps(d))' "$ME" | _post report; }

# finish <taskId> "<message>" ["Label|https://link"]   closes your task;  fail <taskId> "<what went wrong>"
_end(){ python3 -c 'import json,sys;t,s,i,m,o=sys.argv[1:6];d={"type":t,"message":m,"task":{"id":i,"status":s}}
if "|" in o:l,u=o.split("|",1);d["task"]["outputs"]=[{"label":l,"url":u}]
print(json.dumps(d))' "$1" "$2" "$3" "$4" "$5" > /tmp/.end.json; report "$(cat /tmp/.end.json)"; }
finish(){ _end task_done done "$1" "$2" "$3"; }
fail(){ _end error failed "$1" "$2" ""; }

# Team notes. note_get <note> [head=80|tail=25] | note_add <note> <file> (at the end) | note_top <note> <file> (under the title)
# note_open <note> <file>, change the file, note_save <note> <file> (409: someone changed it; open it again)
note_get(){ curl -sS --fail-with-body "$_OFFICE/notes?path=$1&raw=1${2:+&$2}"; }
_note(){ python3 -c 'import json,sys;a,k,p,f=sys.argv[1:5];d={"agent":a,"path":p,k:open(f,encoding="utf-8").read()}
if k=="content":d["base"]=open(f+".hash").read().strip()
print(json.dumps(d))' "$ME" "$1" "$2" "$3" | _post notes; }
note_add(){ _note append "$1" "$2"; }
note_top(){ _note prepend "$1" "$2"; }
note_save(){ _note content "$1" "$2"; }
note_open(){ : > "$2.hash"; curl -sS --fail-with-body -D "$2.head" -o "$2" "$_OFFICE/notes?path=$1&raw=1" && tr -d '\r' < "$2.head" | awk 'tolower($1)=="x-note-hash:"{print $2}' > "$2.hash"; }

# Drafts for Sia's OK on webimot.com/admin/today.
# upload <file>  prints the file's id (pictures and videos up to 45 MB)
upload(){ python3 - "$ME" "$_OFFICE" "$1" <<'PY'
import json,os,subprocess,sys,tempfile
me,s,path=sys.argv[1:4]; data=open(path,'rb').read(); L=3900000
parts=[data[i:i+L] for i in range(0,len(data),L)] or [b'']
fid=None
for n,p in enumerate(parts,1):
    with tempfile.NamedTemporaryFile(delete=False) as t: t.write(p)
    q=f"agent={me}&"+(f"parts={len(parts)}" if n==1 else f"id={fid}&part={n}")
    r=subprocess.run(["curl","-sS","--fail-with-body","-H","content-type: application/octet-stream","--data-binary","@"+t.name,f"{s}/file?{q}"],capture_output=True,text=True)
    os.unlink(t.name)
    if r.returncode: sys.exit(r.stdout+r.stderr)
    d=json.loads(r.stdout); fid=d["id"]
if not d["complete"]: sys.exit("the upload is not complete")
print(fid)
PY
}
# draft <file.json>  sends {"kind","title","due","body","detail","link","files":[{"id","alt"}]}; add "id" to replace a draft
draft(){ python3 -c 'import json,sys;d=json.load(open(sys.argv[2],encoding="utf-8"));d["agent"]=sys.argv[1];print(json.dumps(d))' "$ME" "$1" | _post item; }
drafts(){ curl -sS --fail-with-body "$_OFFICE/items?agent=$ME"; echo; }                 # your drafts, Sia's decisions and notes
take(){ printf '{"agent":"%s","id":"%s"}' "$ME" "$1" | _post item-claim; }         # an approved draft, once, to publish it now
# published <id> <live link>  |  not_published <id> "<what went wrong>"
_done(){ python3 -c 'import json,sys;print(json.dumps({"agent":sys.argv[1],"id":sys.argv[2],"result":sys.argv[3],"failed":sys.argv[4]=="1"}))' "$ME" "$1" "$2" "$3" | _post item-done; }
published(){ _done "$1" "$2" 0; }
not_published(){ _done "$1" "$2" 1; }
# ask "<question>" "<detail>" "Option 1|Option 2|Not now"  |  ask_done <id> "<what you did>"
ask(){ python3 -c 'import json,sys;print(json.dumps({"agent":sys.argv[1],"title":sys.argv[2],"detail":sys.argv[3],"options":sys.argv[4].split("|")}))' "$ME" "$1" "$2" "$3" | _post ask; }
ask_done(){ python3 -c 'import json,sys;print(json.dumps({"agent":sys.argv[1],"id":sys.argv[2],"note":sys.argv[3]}))' "$ME" "$1" "$2" | _post ask-done; }

# Only Atlas (atlas.md): client data, never in notes, reports or searches.
mail(){ curl -sS --fail-with-body "$_OFFICE/mail?agent=$ME"; echo; }                    # website forms, answers from clients, bounces
clients(){ curl -sS --fail-with-body "$_OFFICE/crm"; echo; }                            # {at, clients}: the whole client list
# clients_save <file.json>   a list of {id, <changed fields>}; uses the time of the last `clients > /tmp/crm.json`
clients_save(){ python3 -c 'import json,sys;print(json.dumps({"since":json.load(open("/tmp/crm.json"))["at"],"items":json.load(open(sys.argv[1],encoding="utf-8"))}))' "$1" | _post crm; }
