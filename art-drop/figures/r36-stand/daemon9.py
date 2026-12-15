"""dev helper: load town9 once, then exec /tmp/cmd/*.py files in its namespace (output -> .out)"""
import sys, os, time, glob, io, traceback, contextlib
sys.argv = ['town9.py', '/tmp/t9']
import town9 as T9
ns = dict(T9=T9, T=T9.T, r34=T9.r34)
print('ready', flush=True)
while True:
    for f in sorted(glob.glob('/tmp/cmd/*.py')):
        src = open(f).read(); os.remove(f); buf = io.StringIO()
        with contextlib.redirect_stdout(buf), contextlib.redirect_stderr(buf):
            try: exec(src, ns)
            except Exception: traceback.print_exc()
        open(f[:-3]+'.out', 'w').write(buf.getvalue()+'\n#DONE\n')
    time.sleep(.3)
